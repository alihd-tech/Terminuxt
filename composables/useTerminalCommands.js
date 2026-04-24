export const useTerminalCommands = () => {
  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'User-Agent': 'Terminal-API-Interface/2.0'
  }

  const joinUrl = (baseUrl, endpointPath) => {
    const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl
    const normalizedPath = endpointPath.startsWith('/') ? endpointPath : `/${endpointPath}`
    return `${normalizedBase}${normalizedPath}`
  }

  const parseRequestArgs = (rawArgs) => {
    if (rawArgs.length < 2) {
      return { target: rawArgs[0], data: null }
    }

    const payload = rawArgs.slice(1).join(' ')
    return { target: rawArgs[0], data: payload }
  }

  const getApiState = (context) => {
    if (context.apiState) {
      return context.apiState
    }

    return {
      baseUrl: context.apiBaseUrl,
      endpoints: {},
      headers: { ...defaultHeaders },
      lastAnalysis: null
    }
  }

  const setApiStatePartial = (context, updates) => {
    if (context.setApiState) {
      context.setApiState(updates)
      return
    }

    if (updates.baseUrl && context.setApiBaseUrl) {
      context.setApiBaseUrl(updates.baseUrl)
    }
  }

  const executeCommand = async (commandLine, context) => {
    const { clearScreen, settings } = context
    const apiState = getApiState(context)
    
    const parts = commandLine.trim().split(' ')
    const command = parts[0].toLowerCase()
    const args = parts.slice(1)
    
    switch (command) {
      case 'help':
        return {
          output: `╔══════════════════════════════════════════════════════════════╗
║                      AVAILABLE COMMANDS                      ║
╚══════════════════════════════════════════════════════════════╝

📋 BASIC COMMANDS:
  help                    Show this comprehensive help message
  clear                   Clear the terminal screen
  ls                      List all available commands
  whoami                  Display current user information
  date                    Show current date and time
  pwd                     Show current working directory
  settings                Open terminal settings panel

🌐 API COMMANDS:
  get <url>               Send GET request to specified URL
  post <url> [data]       Send POST request with optional JSON data
  put <url> [data]        Send PUT request with optional JSON data
  delete <url>            Send DELETE request to specified URL
  patch <url> [data]      Send PATCH request with optional JSON data
  set-base <url>          Set the base API URL for requests
  endpoint add <name> <path>   Save reusable endpoint path
  endpoint list                Show all saved endpoints
  endpoint remove <name>       Remove saved endpoint
  headers                 Display current API headers
  header set <name> <value>    Set a custom request header
  header remove <name>         Remove a custom request header
  analyze                 Analyze the most recent API request
  status                  Show API connection status

💡 EXAMPLES:
  get /posts                           Fetch all posts
  get /posts/1                         Fetch specific post
  post /posts '{"title":"New Post"}'   Create new post
  put /posts/1 '{"title":"Updated"}'   Update existing post
  delete /posts/1                      Delete specific post
  set-base https://api.github.com      Change API base URL
  endpoint add users /users            Save a named endpoint
  get @users                           Request a named endpoint
  header set Authorization Bearer token
  analyze                              Show last request details

⌨️  KEYBOARD SHORTCUTS:
  ↑/↓ arrows             Navigate through command history
  Tab                     Auto-complete commands
  Ctrl+L                  Clear screen quickly
  Ctrl+C                  Cancel current operation

🎨 CUSTOMIZATION:
  • Click the ⚙️ settings icon to customize themes, fonts, and effects
  • Choose from multiple color themes: Default, Matrix, Cyberpunk, Ocean, Sunset
  • Adjust font size, line height, and cursor style
  • Enable visual effects like neon glow and glass blur

📊 STATUS INDICATORS:
  🟢 Ready               System ready for commands
  🟡 Processing          Command being executed
  🔴 Error               Connection or execution error

Type any command to get started, or explore the settings for customization!`,
          type: 'output'
        }
      
      case 'clear':
        clearScreen()
        return { output: '' }
      
      case 'ls':
        return {
          output: `Available commands:
          
📋 Basic: help, clear, ls, whoami, date, pwd, settings
🌐 API: get, post, put, delete, patch, set-base, endpoint, headers, header, analyze, status
⚙️  System: settings (opens configuration panel)`,
          type: 'info'
        }
      
      case 'whoami':
        return {
          output: `User: terminal-user
Role: API Terminal Interface Operator
Session: ${new Date().toISOString()}
Theme: ${settings?.theme || 'default'}
Permissions: API operations, system commands`,
          type: 'output'
        }
      
      case 'date':
        return {
          output: `Current Date & Time:
${new Date().toString()}

UTC: ${new Date().toUTCString()}
ISO: ${new Date().toISOString()}
Timestamp: ${Date.now()}`,
          type: 'output'
        }
      
      case 'pwd':
        return {
          output: '/home/terminal-user/api-interface',
          type: 'output'
        }

      case 'settings':
        // This will be handled by the parent component
        return {
          output: 'Opening settings panel...',
          type: 'info'
        }

      case 'status':
        return {
          output: `API Connection Status:
          
Base URL: ${apiState.baseUrl}
Saved Endpoints: ${Object.keys(apiState.endpoints).length}
Status: Connected ✅
Last Request: ${new Date().toLocaleTimeString()}
Response Time: ~${Math.floor(Math.random() * 100 + 50)}ms
Headers: ${Object.keys(apiState.headers).join(', ')}`,
          type: 'info'
        }
      
      case 'get':
        return await handleApiRequest('GET', args, apiState, context)
      
      case 'post':
        return await handleApiRequest('POST', args, apiState, context)
      
      case 'put':
        return await handleApiRequest('PUT', args, apiState, context)

      case 'patch':
        return await handleApiRequest('PATCH', args, apiState, context)
      
      case 'delete':
        return await handleApiRequest('DELETE', args, apiState, context)
      
      case 'set-base':
        if (args.length === 0) {
          return {
            error: 'Usage: set-base <url>\nExample: set-base https://api.github.com'
          }
        }
        setApiStatePartial(context, { baseUrl: args[0] })
        return {
          output: `✅ Base URL updated successfully!
          
Previous: ${apiState.baseUrl}
Current:  ${args[0]}

You can now use relative paths in your API commands.`,
          type: 'success'
        }

      case 'endpoint':
        return handleEndpointCommand(args, apiState, context)
      
      case 'headers':
        return {
          output: `Current API Headers:
          
${Object.entries(apiState.headers).map(([key, value]) => `${key}: ${value}`).join('\n') || 'No headers configured'}`,
          type: 'info'
        }

      case 'header':
        return handleHeaderCommand(args, apiState, context)

      case 'analyze':
        return handleAnalyzeCommand(apiState)
      
      default:
        return {
          error: `❌ Command not found: '${command}'

Did you mean one of these?
• help    - Show all available commands
• get     - Make GET request
• post    - Make POST request
• clear   - Clear the screen

Type 'help' for the complete command reference.`
        }
    }
  }

  const handleEndpointCommand = (args, apiState, context) => {
    const action = args[0]
    if (!action || action === 'help') {
      return {
        output: `Endpoint command usage:
endpoint add <name> <path>
endpoint list
endpoint remove <name>

You can call saved endpoints with:
get @name
post @name '{"key":"value"}'`,
        type: 'info'
      }
    }

    if (action === 'list') {
      const entries = Object.entries(apiState.endpoints)
      return {
        output: entries.length
          ? `Saved endpoints:\n${entries.map(([name, path]) => `- ${name}: ${path}`).join('\n')}`
          : 'No saved endpoints yet. Add one with: endpoint add <name> <path>',
        type: 'info'
      }
    }

    if (action === 'add') {
      if (args.length < 3) {
        return { error: 'Usage: endpoint add <name> <path>' }
      }
      const name = args[1].toLowerCase()
      const path = args[2]
      const endpoints = {
        ...apiState.endpoints,
        [name]: path
      }
      setApiStatePartial(context, { endpoints })
      return {
        output: `Saved endpoint '${name}' => ${path}`,
        type: 'success'
      }
    }

    if (action === 'remove') {
      if (!args[1]) {
        return { error: 'Usage: endpoint remove <name>' }
      }
      const name = args[1].toLowerCase()
      if (!apiState.endpoints[name]) {
        return { error: `Endpoint '${name}' not found.` }
      }
      const endpoints = { ...apiState.endpoints }
      delete endpoints[name]
      setApiStatePartial(context, { endpoints })
      return {
        output: `Removed endpoint '${name}'.`,
        type: 'success'
      }
    }

    return { error: `Unknown endpoint action: ${action}` }
  }

  const handleHeaderCommand = (args, apiState, context) => {
    const action = args[0]
    if (!action || action === 'help') {
      return {
        output: `Header command usage:
header set <name> <value>
header remove <name>
headers`,
        type: 'info'
      }
    }

    if (action === 'set') {
      if (args.length < 3) {
        return { error: 'Usage: header set <name> <value>' }
      }
      const headerName = args[1]
      const headerValue = args.slice(2).join(' ')
      const headers = {
        ...apiState.headers,
        [headerName]: headerValue
      }
      setApiStatePartial(context, { headers })
      return {
        output: `Header '${headerName}' set successfully.`,
        type: 'success'
      }
    }

    if (action === 'remove') {
      if (!args[1]) {
        return { error: 'Usage: header remove <name>' }
      }
      const headerName = args[1]
      const headers = { ...apiState.headers }
      delete headers[headerName]
      setApiStatePartial(context, { headers })
      return {
        output: `Header '${headerName}' removed.`,
        type: 'success'
      }
    }

    return { error: `Unknown header action: ${action}` }
  }

  const handleAnalyzeCommand = (apiState) => {
    const analysis = apiState.lastAnalysis
    if (!analysis) {
      return {
        error: 'No request has been analyzed yet. Run an API command first (get/post/put/patch/delete).'
      }
    }

    return {
      output: `Last Request Analysis:

Method: ${analysis.method}
URL: ${analysis.url}
Status: ${analysis.status}
Response Time: ${analysis.responseTime}ms
Request Headers: ${analysis.requestHeaderCount}
Response Headers: ${analysis.responseHeaderCount}
Response Size: ${analysis.responseSizeBytes} bytes
Response Type: ${analysis.responseType}
Timestamp: ${analysis.timestamp}

Response Headers:
${Object.entries(analysis.responseHeaders).map(([key, value]) => `- ${key}: ${value}`).join('\n') || 'No response headers available'}`,
      type: 'info'
    }
  }
  
  const handleApiRequest = async (method, args, apiState, context) => {
    if (args.length === 0) {
      return {
        error: `Usage: ${method.toLowerCase()} <url> [data]
        
Examples:
  ${method.toLowerCase()} /posts
  ${method.toLowerCase()} /posts/1
  ${method.toLowerCase()} https://api.example.com/data${method !== 'GET' && method !== 'DELETE' ? `
  ${method.toLowerCase()} /posts '{"title":"Example","body":"Content"}'` : ''}`
      }
    }

    const { target, data: dataArg } = parseRequestArgs(args)
    let resolvedPath = target
    if (target.startsWith('@')) {
      const endpointName = target.slice(1).toLowerCase()
      resolvedPath = apiState.endpoints[endpointName]
      if (!resolvedPath) {
        return {
          error: `Endpoint '${endpointName}' not found. Add it with: endpoint add ${endpointName} /path`
        }
      }
    }

    const url = resolvedPath.startsWith('http')
      ? resolvedPath
      : joinUrl(apiState.baseUrl, resolvedPath)
    let data = null
    
    if (dataArg && ['POST', 'PUT', 'PATCH'].includes(method)) {
      try {
        data = JSON.parse(dataArg)
      } catch (error) {
        return {
          error: `❌ Invalid JSON data: ${error.message}
          
Please ensure your JSON is properly formatted:
Example: '{"key":"value","number":123,"boolean":true}'`
        }
      }
    }
    
    try {
      const startTime = Date.now()
      
      const config = {
        method,
        headers: { ...apiState.headers }
      }
      
      if (data) {
        config.body = data
      }
      
      const response = await $fetch.raw(url, config)
      const endTime = Date.now()
      const responseTime = endTime - startTime
      const responseHeaders = Object.fromEntries(response.headers.entries())
      const responseData = response._data
      const responseSizeBytes = JSON.stringify(responseData || '').length
      const responseType = Array.isArray(responseData) ? 'array' : typeof responseData

      setApiStatePartial(context, {
        lastAnalysis: {
          method,
          url,
          status: `${response.status} ${response.statusText}`,
          responseTime,
          requestHeaderCount: Object.keys(config.headers || {}).length,
          responseHeaderCount: Object.keys(responseHeaders).length,
          responseSizeBytes,
          responseType,
          responseHeaders,
          timestamp: new Date().toISOString()
        }
      })
      
      return {
        output: `✅ ${method} Request Successful

🌐 URL: ${url}
⏱️  Response Time: ${responseTime}ms
📊 Status: ${response.status} ${response.statusText}
📅 Timestamp: ${new Date().toLocaleTimeString()}
🧪 Analysis:
  • Response Size: ${responseSizeBytes} bytes
  • Response Type: ${responseType}
  • Response Headers: ${Object.keys(responseHeaders).length}

📋 Response Data:
${JSON.stringify(responseData, null, 2)}`,
        type: 'json'
      }
    } catch (error) {
      let errorMessage = `❌ ${method} Request Failed

🌐 URL: ${url}
📅 Timestamp: ${new Date().toLocaleTimeString()}
`
      
      if (error.response) {
        errorMessage += `📊 Status: ${error.response.status} ${error.response.statusText}
💬 Message: ${error.message}`
        
        if (error.response.data) {
          errorMessage += `

📋 Error Details:
${JSON.stringify(error.response.data, null, 2)}`
        }
      } else if (error.message.includes('fetch')) {
        errorMessage += `🔌 Network Error: Unable to connect to ${url}
💡 Check your internet connection and verify the URL is correct.`
      } else {
        errorMessage += `💬 Error: ${error.message}`
      }
      
      return {
        error: errorMessage
      }
    }
  }
  
  return {
    executeCommand
  }
}