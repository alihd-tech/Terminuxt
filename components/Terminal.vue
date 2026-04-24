<template>
  <div class="h-full w-full flex flex-col relative p-4 md:p-6 lg:p-8">
    <div class="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_20%_20%,rgba(88,166,255,0.2),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(46,160,67,0.18),transparent_30%)]"></div>

    <!-- Settings Panel -->
    <TerminalSettings 
      v-if="showSettings" 
      :settings="settings"
      @update-settings="updateSettings"
      @close="showSettings = false"
    />

    <!-- Terminal Window -->
    <div 
      class="relative h-full w-full flex flex-col terminal-window rounded-2xl overflow-hidden border border-terminal-border-primary/70 shadow-[0_20px_70px_rgba(0,0,0,0.45)]"
      :class="[
        `bg-${currentTheme.bg}`,
        settings.glassEffect ? 'glass-effect' : ''
      ]"
      :style="{ 
        fontFamily: getFontFamily(settings.fontFamily),
        fontSize: settings.fontSize + 'px',
        lineHeight: settings.lineHeight
      }"
    >
      <!-- Terminal Header -->
      <div 
        class="flex items-center justify-between px-5 py-3 border-b backdrop-blur-md"
        :class="[
          `bg-${currentTheme.bg}`,
          `border-terminal-border-primary`,
          settings.glassEffect ? 'glass-effect' : ''
        ]"
      >
        <div class="flex items-center space-x-4">
          <div class="flex space-x-2">
            <button
              class="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors cursor-pointer"
              type="button"
              title="Reset terminal"
              @click="resetTerminal"
            ></button>
            <button
              class="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors cursor-pointer"
              type="button"
              title="Clear command history"
              @click="clearHistoryOnly"
            ></button>
            <button
              class="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors cursor-pointer"
              type="button"
              title="Run help"
              @click="runHelpCommand"
            ></button>
          </div>
          <div class="text-sm font-medium" :class="`text-${currentTheme.secondary}`">
            Terminuxt
          </div>
          <span class="hidden md:inline-flex px-2 py-0.5 rounded-full text-[11px] border border-terminal-border-primary text-terminal-text-secondary">
            Interactive Mode
          </span>
        </div>
        
        <div class="flex items-center space-x-4">
          <div class="text-xs" :class="`text-terminal-text-secondary`">
            {{ currentTime }}
          </div>
          <button
            @click="showSettings = !showSettings"
            class="p-1.5 rounded-md hover:bg-white/10 transition-colors"
            :class="`text-${currentTheme.secondary} hover:text-${currentTheme.primary}`"
          >
            <CogIcon class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Terminal Output -->
      <div 
        ref="outputContainer"
        class="flex-1 overflow-y-auto terminal-scrollbar p-5 md:p-6 space-y-2"
        :class="[
          `bg-${currentTheme.bg}`,
          settings.glassEffect ? 'glass-effect' : ''
        ]"
        @click="focusInput"
      >
        <!-- Welcome Animation -->
        <div v-if="showWelcome" class="mb-6">
          <WelcomeAnimation 
            :theme="currentTheme"
            :settings="settings"
            @complete="onWelcomeComplete"
          />
        </div>

        <!-- Command Output -->
        <div
          v-for="(line, index) in output"
          :key="index"
          class="whitespace-pre-wrap fade-in rounded-lg px-3 py-2 border border-transparent"
          :class="[
            line.type === 'command' ? 'bg-black/10 border-terminal-border-primary/40' : '',
            line.type === 'error' ? 'bg-red-500/10 border-red-400/30' : '',
            line.type === 'success' ? 'bg-green-500/10 border-green-400/30' : '',
            line.type === 'info' ? 'bg-blue-500/10 border-blue-400/30' : '',
            line.type === 'warning' ? 'bg-yellow-500/10 border-yellow-400/30' : '',
            line.type === 'json' ? 'bg-white/[0.03] border-terminal-border-primary/40' : ''
          ]"
        >
          <div v-if="line.type === 'command'" :class="`text-${currentTheme.primary}`">
            <span :class="`text-${currentTheme.secondary}`">{{ prompt }}</span>
            <span :class="`text-terminal-text-primary`">{{ line.content }}</span>
          </div>
          <div v-else-if="line.type === 'output'" :class="`text-terminal-text-primary pl-4`">
            {{ line.content }}
          </div>
          <div v-else-if="line.type === 'error'" class="text-terminal-colors-red pl-4">
            {{ line.content }}
          </div>
          <div v-else-if="line.type === 'success'" :class="`text-${currentTheme.primary} pl-4`">
            {{ line.content }}
          </div>
          <div v-else-if="line.type === 'info'" class="text-terminal-colors-blue pl-4">
            {{ line.content }}
          </div>
          <div v-else-if="line.type === 'warning'" class="text-terminal-colors-yellow pl-4">
            {{ line.content }}
          </div>
          <div v-else-if="line.type === 'json'" :class="`text-terminal-text-primary pl-4`">
            <pre class="text-sm overflow-x-auto"><code v-html="formatJson(line.content)"></code></pre>
          </div>
        </div>

        <!-- Current Input Line -->
        <div
          v-if="!showWelcome"
          class="flex items-center mt-3 rounded-lg border border-terminal-border-primary/60 bg-black/15 px-3 py-2"
          :class="`text-${currentTheme.primary}`"
        >
          <span :class="`text-${currentTheme.secondary}`">{{ prompt }}</span>
          <input
            ref="commandInput"
            v-model="currentCommand"
            class="flex-1 bg-transparent outline-none border-none ml-1"
            :class="[
              `text-terminal-text-primary`,
              settings.glowEffect ? 'neon-glow' : ''
            ]"
            :style="{ fontFamily: getFontFamily(settings.fontFamily) }"
            @keydown="handleKeyDown"
            @keyup="handleKeyUp"
            autocomplete="off"
            spellcheck="false"
            :placeholder="settings.showHints ? 'Type a command or \'help\' for assistance...' : ''"
          />
          <span 
            class="animate-cursor-blink ml-1"
            :class="[
              `text-${currentTheme.primary}`,
              settings.glowEffect ? 'neon-glow' : ''
            ]"
          >
            {{ settings.cursorStyle === 'block' ? '█' : '|' }}
          </span>
        </div>
      </div>

      <!-- Status Bar -->
      <div 
        class="px-5 py-2.5 border-t text-xs flex justify-between items-center backdrop-blur-md"
        :class="[
          `bg-${currentTheme.bg}`,
          `border-terminal-border-primary`,
          `text-terminal-text-secondary`,
          settings.glassEffect ? 'glass-effect' : ''
        ]"
      >
        <div class="flex items-center flex-wrap gap-2 md:gap-3">
          <span class="px-2 py-1 rounded-md bg-white/5 border border-terminal-border-primary/60">Commands: {{ commandHistory.length }}</span>
          <span class="px-2 py-1 rounded-md bg-white/5 border border-terminal-border-primary/60 max-w-[320px] truncate">API: {{ apiState.baseUrl }}</span>
          <span class="px-2 py-1 rounded-md bg-white/5 border border-terminal-border-primary/60 capitalize">Theme: {{ settings.theme }}</span>
        </div>
        <div class="flex items-center space-x-2">
          <div 
            class="w-2 h-2 rounded-full"
            :class="connectionStatus === 'Ready' ? 'bg-terminal-colors-green' : 
                   connectionStatus === 'Processing...' ? 'bg-terminal-colors-yellow animate-pulse' : 
                   'bg-terminal-colors-red'"
          ></div>
          <span>{{ connectionStatus }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick, computed, watch } from 'vue'
import { CogIcon } from '@heroicons/vue/24/outline'
import { useTerminalCommands } from '~/composables/useTerminalCommands'

const outputContainer = ref(null)
const commandInput = ref(null)
const currentCommand = ref('')
const currentTime = ref('')
const connectionStatus = ref('Ready')
const showSettings = ref(false)
const showWelcome = ref(true)

const output = reactive([])
const commandHistory = reactive([])
const historyIndex = ref(-1)

const defaultSettings = () => ({
  theme: 'default',
  fontFamily: 'Fira Code',
  fontSize: 14,
  lineHeight: 1.5,
  cursorStyle: 'line',
  glowEffect: false,
  glassEffect: false,
  showHints: true,
  animationSpeed: 'normal',
  transparency: 0.95
})

const settings = reactive(defaultSettings())

const themes = {
  default: {
    bg: 'terminal-bg-primary',
    primary: 'terminal-colors-green',
    secondary: 'terminal-text-secondary',
    accent: 'terminal-text-accent'
  },
  matrix: {
    bg: 'themes-matrix-bg',
    primary: 'themes-matrix-primary',
    secondary: 'themes-matrix-secondary',
    accent: 'themes-matrix-accent'
  },
  cyberpunk: {
    bg: 'themes-cyberpunk-bg',
    primary: 'themes-cyberpunk-primary',
    secondary: 'themes-cyberpunk-secondary',
    accent: 'themes-cyberpunk-accent'
  },
  ocean: {
    bg: 'themes-ocean-bg',
    primary: 'themes-ocean-primary',
    secondary: 'themes-ocean-secondary',
    accent: 'themes-ocean-accent'
  },
  sunset: {
    bg: 'themes-sunset-bg',
    primary: 'themes-sunset-primary',
    secondary: 'themes-sunset-secondary',
    accent: 'themes-sunset-accent'
  }
}

const currentTheme = computed(() => themes[settings.theme] || themes.default)

const prompt = ref('user@terminuxt:~$ ')

const { executeCommand } = useTerminalCommands()

const defaultApiState = () => ({
  baseUrl: 'https://jsonplaceholder.typicode.com',
  endpoints: {},
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'User-Agent': 'Terminuxt/2.0'
  },
  lastAnalysis: null
})

const apiState = reactive(defaultApiState())

// Font family mapping
const getFontFamily = (fontName) => {
  const fontMap = {
    'Fira Code': "'Fira Code', 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', 'Consolas', 'Courier New', monospace",
    'JetBrains Mono': "'JetBrains Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', 'Consolas', 'Courier New', monospace",
    'Source Code Pro': "'Source Code Pro', 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', 'Consolas', 'Courier New', monospace",
    'SF Mono': "'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', 'Consolas', 'Courier New', monospace",
    'Monaco': "'Monaco', 'SF Mono', 'Inconsolata', 'Roboto Mono', 'Consolas', 'Courier New', monospace",
    'Consolas': "'Consolas', 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', 'Courier New', monospace"
  }
  return fontMap[fontName] || fontMap['Fira Code']
}

// Load settings from localStorage
onMounted(() => {
  loadSettings()
  updateTime()
  setInterval(updateTime, 1000)
})

// Watch for settings changes and save to localStorage
watch(settings, () => {
  saveSettings()
}, { deep: true })

watch(apiState, () => {
  saveSettings()
}, { deep: true })

const loadSettings = () => {
  const saved = localStorage.getItem('terminal-settings')
  if (saved) {
    Object.assign(settings, JSON.parse(saved))
  }

  const savedApiState = localStorage.getItem('terminal-api-state')
  if (savedApiState) {
    Object.assign(apiState, defaultApiState(), JSON.parse(savedApiState))
  }
}

const saveSettings = () => {
  localStorage.setItem('terminal-settings', JSON.stringify(settings))
  localStorage.setItem('terminal-api-state', JSON.stringify(apiState))
}

const updateSettings = (newSettings) => {
  Object.assign(settings, newSettings)
}

const updateTime = () => {
  currentTime.value = new Date().toLocaleTimeString()
}

const focusInput = () => {
  if (!showWelcome.value) {
    nextTick(() => {
      commandInput.value?.focus()
    })
  }
}

const scrollToBottom = () => {
  nextTick(() => {
    if (outputContainer.value) {
      outputContainer.value.scrollTop = outputContainer.value.scrollHeight
    }
  })
}

const addOutput = (content, type = 'output') => {
  output.push({ content, type })
  scrollToBottom()
}

const onWelcomeComplete = () => {
  showWelcome.value = false
  nextTick(() => {
    focusInput()
  })
}

const formatJson = (jsonString) => {
  try {
    const obj = typeof jsonString === 'string' ? JSON.parse(jsonString) : jsonString
    return JSON.stringify(obj, null, 2)
      .replace(/(".*?")/g, '<span class="text-terminal-colors-green">$1</span>')
      .replace(/(\d+)/g, '<span class="text-terminal-colors-blue">$1</span>')
      .replace(/(true|false|null)/g, '<span class="text-terminal-colors-purple">$1</span>')
  } catch {
    return jsonString
  }
}

const handleKeyDown = async (event) => {
  switch (event.key) {
    case 'Enter':
      await executeCommandLine()
      break
    case 'ArrowUp':
      event.preventDefault()
      navigateHistory(-1)
      break
    case 'ArrowDown':
      event.preventDefault()
      navigateHistory(1)
      break
    case 'Tab':
      event.preventDefault()
      handleTabCompletion()
      break
    case 'l':
      if (event.ctrlKey) {
        event.preventDefault()
        clearScreen()
      }
      break
  }
}

const handleKeyUp = (event) => {
  if (!['ArrowUp', 'ArrowDown'].includes(event.key)) {
    historyIndex.value = -1
  }
}

const executeCommandLine = async () => {
  const command = currentCommand.value.trim()
  
  if (!command) return

  addOutput(command, 'command')
  commandHistory.push(command)
  historyIndex.value = -1
  currentCommand.value = ''
  
  connectionStatus.value = 'Processing...'
  try {
    const result = await executeCommand(command, {
      apiState,
      addOutput,
      setApiState: (updates) => { Object.assign(apiState, updates) },
      clearScreen,
      settings
    })
    
    if (result.error) {
      addOutput(result.error, 'error')
    } else if (result.output) {
      addOutput(result.output, result.type || 'output')
    }
  } catch (error) {
    addOutput(`Error: ${error.message}`, 'error')
  }
  
  connectionStatus.value = 'Ready'
}

const navigateHistory = (direction) => {
  if (commandHistory.length === 0) return
  
  const newIndex = historyIndex.value + direction
  
  if (newIndex >= 0 && newIndex < commandHistory.length) {
    historyIndex.value = newIndex
    currentCommand.value = commandHistory[commandHistory.length - 1 - newIndex]
  } else if (newIndex < 0) {
    historyIndex.value = -1
    currentCommand.value = ''
  }
}

const handleTabCompletion = () => {
  const commands = ['help', 'clear', 'ls', 'whoami', 'date', 'pwd', 'get', 'post', 'put', 'delete', 'patch', 'set-base', 'endpoint', 'headers', 'header', 'analyze', 'status', 'settings']
  const input = currentCommand.value.toLowerCase()
  const matches = commands.filter(cmd => cmd.startsWith(input))
  
  if (matches.length === 1) {
    currentCommand.value = matches[0] + ' '
  } else if (matches.length > 1) {
    addOutput(`Available: ${matches.join(', ')}`, 'info')
  }
}

const clearScreen = () => {
  output.length = 0
}

const clearHistoryOnly = () => {
  commandHistory.length = 0
  historyIndex.value = -1
  addOutput('Command history cleared.', 'info')
}

const runHelpCommand = async () => {
  const helpCommand = 'help'
  addOutput(helpCommand, 'command')

  connectionStatus.value = 'Processing...'
  try {
    const result = await executeCommand(helpCommand, {
      apiState,
      addOutput,
      setApiState: (updates) => { Object.assign(apiState, updates) },
      clearScreen,
      settings
    })

    if (result?.error) {
      addOutput(result.error, 'error')
    } else if (result?.output) {
      addOutput(result.output, result.type || 'output')
    }
  } catch (error) {
    addOutput(`Error: ${error.message}`, 'error')
  }

  connectionStatus.value = 'Ready'
  focusInput()
}

const resetTerminal = () => {
  clearScreen()
  commandHistory.length = 0
  historyIndex.value = -1
  currentCommand.value = ''
  Object.assign(settings, defaultSettings())
  Object.assign(apiState, defaultApiState())
  saveSettings()
  addOutput('Terminal reset to default configuration.', 'success')
  focusInput()
}
</script>