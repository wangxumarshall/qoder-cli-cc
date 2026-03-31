# /qoder:status

Retrieves the status of your Qoder CLI tasks/sessions.

Usage:
/qoder:status

Under the hood, this uses the `qoder_execute` tool to run `qodercli -p '/status'`.

<example>
User: /qoder:status
Assistant: Let me check the status of your Qoder tasks.
<invoke>
<tool_name>qoder_execute</tool_name>
<parameters>
{"args": ["-p", "/status"]}
</parameters>
</invoke>
</example>
