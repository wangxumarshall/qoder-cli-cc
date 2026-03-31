# /qoder:adversarial-review

Performs an adversarial code review of your local git changes. It asks Qoder to focus specifically on security vulnerabilities, potential bugs, and edge cases.

Usage:
/qoder:adversarial-review

Under the hood, this uses the `qoder_execute` tool to run `qodercli -p '/review Focus on security vulnerabilities, potential bugs, and edge cases'`.

<example>
User: /qoder:adversarial-review
Assistant: I will now invoke the Qoder CLI to perform an adversarial review of your local changes.
<invoke>
<tool_name>qoder_execute</tool_name>
<parameters>
{"args": ["-p", "/review Focus on security vulnerabilities, potential bugs, and edge cases"]}
</parameters>
</invoke>
</example>
