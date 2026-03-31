# /qoder:review

Performs a context-aware code review of your local git changes using the official Qoder `/review` command.

Usage:
/qoder:review [--background]

Under the hood, this uses the `qoder_execute` tool to run `qodercli -p '/review'`.

<example>
User: /qoder:review
Assistant: I will now invoke the Qoder CLI to perform a review of your local changes.
<invoke>
<tool_name>qoder_execute</tool_name>
<parameters>
{"args": ["-p", "/review"]}
</parameters>
</invoke>
</example>

<example>
User: /qoder:review --background
Assistant: I will now invoke the Qoder CLI to perform a review of your local changes in the background.
<invoke>
<tool_name>qoder_execute</tool_name>
<parameters>
{"args": ["-p", "/review --background"]}
</parameters>
</invoke>
</example>
