from datetime import datetime, timezone
from platform import python_version


def main() -> None:
    now = datetime.now(timezone.utc).isoformat(timespec="seconds")
    print("Hello from GitHub Codespaces!")
    print(f"Python: {python_version()}")
    print(f"UTC time: {now}")


if __name__ == "__main__":
    main()
