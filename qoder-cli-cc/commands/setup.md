# /qoder:setup

Sets up the Qoder CLI environment. It checks if `qodercli` is installed globally via npm, and if not, attempts to install it. It also checks for the `QODER_PERSONAL_ACCESS_TOKEN` environment variable.

Usage:
/qoder:setup

<example>
User: /qoder:setup
Assistant: I will now run the `qoder_setup` tool to ensure the Qoder CLI is installed and your token is configured.
<invoke>
<tool_name>qoder_setup</tool_name>
<parameters>
{}
</parameters>
</invoke>
</example>
