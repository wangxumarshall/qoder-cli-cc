# /qoder:quest

Delegates a specification-driven task to the Qoder Agent using the official Qoder `/quest` command.

Usage:
/qoder:quest <task_description>

Under the hood, this uses the `qoder_execute` tool to run `qodercli -p '/quest <task_description>'`.

<example>
User: /qoder:quest "Refactor the user authentication module to support OAuth2"
Assistant: I will delegate this task to Qoder by running the quest command.
<invoke>
<tool_name>qoder_execute</tool_name>
<parameters>
{"args": ["-p", "/quest Refactor the user authentication module to support OAuth2"]}
</parameters>
</invoke>
</example>
