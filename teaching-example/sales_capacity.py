"""Teaching example for Cavinova issue #2. Run with Python 3."""

# Illustrative annual productivity per fully ramped seller.
WINS_PER_SELLER = 24


def compare(sellers, remaining_eligible_accounts):
    capacity = sellers * WINS_PER_SELLER
    expected = min(capacity, remaining_eligible_accounts)
    legacy = min(expected, 192)
    return legacy, expected


cases = [
    (3, 1000, 72, 72),
    (8, 1000, 192, 192),
    (12, 1000, 192, 288),
    (24, 1000, 192, 576),
    (24, 150, 150, 150),
]

print("Sellers | Eligible accounts | Legacy wins | Revised wins")
for sellers, eligible, old, revised in cases:
    actual = compare(sellers, eligible)
    assert actual == (old, revised), (sellers, eligible, actual)
    print(f"{sellers:7} | {eligible:17} | {old:11} | {revised:12}")
