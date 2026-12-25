# Reproduce the Personal 1.5 release

Use Python 3.11+ and Node.js 22+ at the repository root. This edition builds from the checked 1.4.0 files already in this repository. No server, customer data or secrets are used.

```sh
out=$(mktemp -d)
python3 personal/1.5.0/build.py downloads/1.4.0 "$out"
cmp downloads/1.5.0/SHA256SUMS "$out/SHA256SUMS"
python3 personal/1.5.0/verify.py "$out"
node personal/1.5.0/verify-lab.mjs "$out/Planerix-Offer-Lab.html"
```

[Walk through the six new planning examples](start.md). The earlier five CSV cases are documented in the examples ZIP. Each plugin gets one estimate workflow, one team budget workflow, one sector-specific stock or cash workflow and the three existing workflows. The tests verify packaging, numeric fixtures and the offline example. They cannot guarantee any specific model response. For acceptance in a host, check all starter questions with the corresponding example, repeat with an unknown cost and request a customer draft. The assistant should identify missing evidence, separate hypotheses from results and keep internal figures out of the draft.
