# /qoder:cancel

Cancels the current Qoder CLI task.

Usage:
/qoder:cancel

Under the hood, this uses the `qoder_execute` tool to run `qodercli -p '/cancel'`.

<example>
User: /qoder:cancel
Assistant: I will cancel the current Qoder task.
<invoke>
<tool_name>qoder_execute</tool_name>
<parameters>
{"args": ["-p", "/cancel"]}
</parameters>
</invoke>
</example>
