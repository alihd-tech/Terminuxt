<template>
  <div class="space-y-4">
    <!-- ASCII Art Header -->
    <div v-if="currentStep >= 0" class="text-center fade-in">
      <pre :class="`text-${theme.primary} text-sm font-bold neon-glow`">
╔══════════════════════════════════════════════════════════════╗
║                          TERMINUXT                           ║
║                         Version 2.0                         ║
╚══════════════════════════════════════════════════════════════╝
      </pre>
    </div>

    <!-- System Information -->
    <div v-if="currentStep >= 1" class="space-y-2 fade-in">
      <div :class="`text-${theme.secondary}`">
        <span class="animate-pulse">●</span> Initializing system components...
      </div>
      <div v-if="currentStep >= 2" :class="`text-${theme.primary} pl-4`">
        ✓ Terminal interface loaded
      </div>
      <div v-if="currentStep >= 3" :class="`text-${theme.primary} pl-4`">
        ✓ API client initialized
      </div>
      <div v-if="currentStep >= 4" :class="`text-${theme.primary} pl-4`">
        ✓ Command parser ready
      </div>
      <div v-if="currentStep >= 5" :class="`text-${theme.primary} pl-4`">
        ✓ Settings loaded
      </div>
    </div>

    <!-- Welcome Message -->
    <div v-if="currentStep >= 6" class="space-y-3 fade-in">
      <div :class="`text-${theme.accent} text-lg font-semibold`">
        Welcome to Terminuxt!
      </div>
      <div :class="`text-terminal-text-primary`">
        A powerful command-line interface for API interactions and system operations.
      </div>
    </div>

    <!-- Feature Highlights -->
    <div v-if="currentStep >= 7" class="space-y-2 fade-in">
      <div :class="`text-${theme.secondary} font-medium`">Key Features:</div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
        <div v-if="currentStep >= 8" :class="`text-terminal-text-primary slide-in`">
          • RESTful API operations (GET, POST, PUT, DELETE)
        </div>
        <div v-if="currentStep >= 9" :class="`text-terminal-text-primary slide-in`">
          • JSON response formatting and syntax highlighting
        </div>
        <div v-if="currentStep >= 10" :class="`text-terminal-text-primary slide-in`">
          • Command history and auto-completion
        </div>
        <div v-if="currentStep >= 11" :class="`text-terminal-text-primary slide-in`">
          • Customizable themes and visual effects
        </div>
        <div v-if="currentStep >= 12" :class="`text-terminal-text-primary slide-in`">
          • Real-time connection status monitoring
        </div>
        <div v-if="currentStep >= 13" :class="`text-terminal-text-primary slide-in`">
          • Keyboard shortcuts and navigation
        </div>
      </div>
    </div>

    <!-- Quick Start -->
    <div v-if="currentStep >= 14" class="space-y-2 fade-in">
      <div :class="`text-${theme.secondary} font-medium`">Quick Start:</div>
      <div class="space-y-1 text-sm">
        <div :class="`text-terminal-text-primary`">
          • Type <span :class="`text-${theme.primary} font-mono bg-terminal-bg-tertiary px-1 rounded`">help</span> to see all available commands
        </div>
        <div :class="`text-terminal-text-primary`">
          • Use <span :class="`text-${theme.primary} font-mono bg-terminal-bg-tertiary px-1 rounded`">get /posts</span> to fetch data from the API
        </div>
        <div :class="`text-terminal-text-primary`">
          • Press <span :class="`text-${theme.primary} font-mono bg-terminal-bg-tertiary px-1 rounded`">Ctrl+L</span> to clear the screen
        </div>
        <div :class="`text-terminal-text-primary`">
          • Click the ⚙️ icon to customize your terminal experience
        </div>
      </div>
    </div>

    <!-- Ready Message -->
    <div v-if="currentStep >= 15" class="text-center fade-in">
      <div :class="`text-${theme.primary} text-lg font-bold animate-pulse`">
        System Ready - Happy Coding! 🚀
      </div>
      <div :class="`text-${theme.secondary} text-sm mt-2`">
        Press any key to continue...
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  theme: {
    type: Object,
    required: true
  },
  settings: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['complete'])

const currentStep = ref(-1)

const animationSpeed = {
  slow: 800,
  normal: 400,
  fast: 200,
  none: 0
}

onMounted(() => {
  startAnimation()
  
  // Listen for any key press to skip animation
  const handleKeyPress = () => {
    if (currentStep.value < 15) {
      currentStep.value = 15
      setTimeout(() => {
        emit('complete')
        document.removeEventListener('keydown', handleKeyPress)
      }, 1000)
    } else {
      emit('complete')
      document.removeEventListener('keydown', handleKeyPress)
    }
  }
  
  document.addEventListener('keydown', handleKeyPress)
})

const startAnimation = () => {
  const speed = animationSpeed[props.settings.animationSpeed] || animationSpeed.normal
  
  if (speed === 0) {
    // Skip animation
    currentStep.value = 15
    setTimeout(() => emit('complete'), 500)
    return
  }
  
  const steps = Array.from({ length: 16 }, (_, i) => i)
  
  steps.forEach((step, index) => {
    setTimeout(() => {
      currentStep.value = step
      if (step === 15) {
        setTimeout(() => emit('complete'), 2000)
      }
    }, index * speed)
  })
}
</script>