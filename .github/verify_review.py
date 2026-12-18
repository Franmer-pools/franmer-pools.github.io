"""Verify a signed review against an exact Git tree. Run this from a trusted copy."""
import argparse
import base64
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

RECEIPT = b".review/receipt.json"
SIGNATURE = b".review/receipt.sig"
HEX = re.compile(r"[0-9a-f]{64}")
SPKI = bytes.fromhex("302a300506032b6570032100")
FIELDS = {"schema", "tree_sha256", "audit_sha256", "registry_sha256", "rules",
          "open", "approved", "mobile", "desktop"}


class Blocked(Exception):
    pass


def require(condition, reason):
    if not condition:
        raise Blocked(reason)


def git(*args):
    return subprocess.check_output(["git", "--no-replace-objects", *args],
                                   stderr=subprocess.DEVNULL)


def snapshot(ref):
    """Hash tracked path, mode, type and blob bytes. Gitlinks are identified by commit."""
    commit = git("rev-parse", "--verify", "--end-of-options", ref + "^{commit}").strip()
    require(re.fullmatch(rb"[0-9a-f]{40}|[0-9a-f]{64}", commit), "invalid commit")
    raw = git("ls-tree", "-r", "-z", "--full-tree", commit)
    digest = hashlib.sha256(b"review-tree-v1\0")
    extras = {}
    seen = set()
    with subprocess.Popen(["git", "--no-replace-objects", "cat-file", "--batch"],
                          stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                          stderr=subprocess.DEVNULL) as reader:
        try:
            for entry in raw.split(b"\0"):
                if not entry:
                    continue
                meta, path = entry.split(b"\t", 1)
                mode, kind, oid = meta.split(b" ")
                require(path and path not in seen, "invalid tracked path")
                seen.add(path)
                if path in (RECEIPT, SIGNATURE):
                    require((mode, kind) == (b"100644", b"blob"), "invalid receipt file type")
                    extras[path] = oid
                    continue
                digest.update(mode + b" " + kind + b"\0" + path + b"\0")
                if kind == b"commit" and mode == b"160000":
                    digest.update(oid + b"\0")
                    continue
                require(kind == b"blob", "unsupported Git entry")
                reader.stdin.write(oid + b"\n")
                reader.stdin.flush()
                obj, typ, size = reader.stdout.readline().split()
                require(obj == oid and typ == kind and size.isdigit(), "unreadable Git blob")
                left = int(size)
                blob = hashlib.sha256()
                while left:
                    block = reader.stdout.read(min(left, 1024 * 1024))
                    require(block, "incomplete Git blob")
                    blob.update(block)
                    left -= len(block)
                require(reader.stdout.read(1) == b"\n", "invalid Git stream")
                digest.update(blob.digest())
            reader.stdin.close()
            require(reader.wait() == 0, "Git reader failed")
        finally:
            if reader.poll() is None:
                reader.kill()
    return digest.hexdigest(), extras


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, "duplicate receipt field")
        result[key] = value
    return result


def verify(ref):
    pin = os.environ.get("REVIEW_REGISTRY_SHA256", "")
    pub = os.environ.get("REVIEW_PUBLIC_KEY_B64", "")
    require(HEX.fullmatch(pin) and pin != "0"*64 and pub, "review policy not configured")
    der = base64.b64decode(pub, validate=True)
    require(der.startswith(SPKI) and len(der) == len(SPKI) + 32, "invalid public key")
    checksum, extra = snapshot(ref)
    require(set(extra) == {RECEIPT, SIGNATURE}, "signed receipt missing")
    require(int(git("cat-file", "-s", extra[RECEIPT])) <= 16384, "receipt too large")
    require(int(git("cat-file", "-s", extra[SIGNATURE])) == 64, "invalid signature size")
    original = git("cat-file", "blob", extra[RECEIPT])
    sig = git("cat-file", "blob", extra[SIGNATURE])
    with tempfile.TemporaryDirectory() as work:
        key, data, signature = [Path(work) / x for x in ("key", "data", "signature")]
        key.write_bytes(der)
        data.write_bytes(original)
        signature.write_bytes(sig)
        verified = subprocess.run(["openssl", "pkeyutl", "-verify", "-pubin",
                                   "-keyform", "DER", "-inkey", str(key),
                                   "-rawin", "-in", str(data), "-sigfile", str(signature)],
                                  stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        require(verified.returncode == 0, "signature verification failed")
    row = json.loads(original.decode("utf-8"), object_pairs_hook=unique)
    require(type(row) is dict and set(row) == FIELDS, "unexpected fields")
    for field in ("tree_sha256", "audit_sha256", "registry_sha256"):
        require(isinstance(row[field], str) and HEX.fullmatch(row[field])
                and row[field] != "0"*64, "invalid digest")
    require(row["tree_sha256"] == checksum, "reviewed tree changed")
    require(row["registry_sha256"] == pin, "registry changed")
    require(type(row["schema"]) is int and row["schema"] == 1, "unsupported schema")
    require(type(row["rules"]) is int and row["rules"] > 0, "invalid rule count")
    require(type(row["open"]) is int and row["open"] == 0, "unresolved checks")
    require(all(row[k] is True for k in ("approved", "mobile", "desktop")),
            "approval or visual checks missing")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("command", choices=["tree", "verify"])
    parser.add_argument("commit", nargs="?", default="HEAD")
    args = parser.parse_args()
    try:
        if args.command == "tree":
            print(snapshot(args.commit)[0])
        else:
            verify(args.commit)
            print("PASS signed receipt matches the proposed tree and registry")
    except Blocked as error:
        sys.exit("BLOCKED: " + str(error))
    except (OSError, ValueError, subprocess.SubprocessError, RecursionError):
        sys.exit("BLOCKED: invalid input or verifier unavailable")
