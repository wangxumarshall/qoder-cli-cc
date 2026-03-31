# /qoder:resume

Resumes a background or paused Qoder CLI task.

Usage:
/qoder:resume

Under the hood, this uses the `qoder_execute` tool to run `qodercli -p '/resume'`.

<example>
User: /qoder:resume
Assistant: I will resume your Qoder task.
<invoke>
<tool_name>qoder_execute</tool_name>
<parameters>
{"args": ["-p", "/resume"]}
</parameters>
</invoke>
</example>
