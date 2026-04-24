<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-md p-4">
    <div class="relative w-full max-w-3xl max-h-[88vh] overflow-hidden rounded-2xl border border-terminal-border-primary/70 bg-terminal-bg-secondary shadow-[0_25px_80px_rgba(0,0,0,0.55)]">
      <div class="pointer-events-none absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_15%_15%,rgba(88,166,255,0.22),transparent_35%),radial-gradient(circle_at_85%_10%,rgba(46,160,67,0.18),transparent_30%)]"></div>
      <div class="relative p-6 md:p-7 overflow-y-auto max-h-[88vh] terminal-scrollbar">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-xl md:text-2xl font-bold text-terminal-text-primary">Terminuxt Settings</h2>
          <p class="text-xs md:text-sm text-terminal-text-secondary mt-1">Tune appearance, cursor behavior, and interaction feel.</p>
        </div>
        <button
          @click="$emit('close')"
          class="p-2 rounded-lg border border-terminal-border-primary/60 bg-white/5 hover:bg-white/10 transition-colors text-terminal-text-secondary hover:text-terminal-text-primary"
        >
          <XMarkIcon class="w-5 h-5" />
        </button>
      </div>

      <div class="space-y-5">
        <!-- Theme Settings -->
        <div class="rounded-xl border border-terminal-border-primary/60 bg-black/15 p-4 md:p-5">
          <h3 class="text-lg font-semibold text-terminal-text-primary mb-4">Appearance</h3>
          <div class="grid grid-cols-2 gap-4">
            <div class="col-span-2 md:col-span-1">
              <label class="block text-sm font-medium text-terminal-text-secondary mb-2">Theme</label>
              <select
                v-model="localSettings.theme"
                class="w-full bg-terminal-bg-tertiary border border-terminal-border-primary rounded-lg px-3 py-2.5 text-terminal-text-primary focus:outline-none focus:ring-2 focus:ring-terminal-colors-blue"
              >
                <option value="default">Default</option>
                <option value="matrix">Glass</option> 
              </select>
            </div>

            <div class="col-span-2 md:col-span-1">
              <label class="block text-sm font-medium text-terminal-text-secondary mb-2">Font Family</label>
              <select
                v-model="localSettings.fontFamily"
                class="w-full bg-terminal-bg-tertiary border border-terminal-border-primary rounded-lg px-3 py-2.5 text-terminal-text-primary focus:outline-none focus:ring-2 focus:ring-terminal-colors-blue"
              >
                <option value="Fira Code">Fira Code</option>
                <option value="JetBrains Mono">JetBrains Mono</option>
                <option value="Source Code Pro">Source Code Pro</option>
                <option value="SF Mono">SF Mono</option>
                <option value="Monaco">Monaco</option>
                <option value="Consolas">Consolas</option>
              </select>
            </div>

            <div class="col-span-2 md:col-span-1">
              <label class="block text-sm font-medium text-terminal-text-secondary mb-2">
                Font Size: {{ localSettings.fontSize }}px
              </label>
              <input
                v-model.number="localSettings.fontSize"
                type="range"
                min="10"
                max="24"
                class="w-full h-2 bg-terminal-bg-tertiary rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            <div class="col-span-2 md:col-span-1">
              <label class="block text-sm font-medium text-terminal-text-secondary mb-2">
                Line Height: {{ localSettings.lineHeight }}
              </label>
              <input
                v-model.number="localSettings.lineHeight"
                type="range"
                min="1.2"
                max="2.0"
                step="0.1"
                class="w-full h-2 bg-terminal-bg-tertiary rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>
        </div>

        <!-- Cursor Settings -->
        <div class="rounded-xl border border-terminal-border-primary/60 bg-black/15 p-4 md:p-5">
          <h3 class="text-lg font-semibold text-terminal-text-primary mb-3">Cursor</h3>
          <div class="grid grid-cols-2 gap-4">
            <div class="col-span-2 md:col-span-1">
              <label class="block text-sm font-medium text-terminal-text-secondary mb-2">Cursor Style</label>
              <div class="flex space-x-4">
                <label class="flex items-center rounded-lg border border-terminal-border-primary/50 bg-white/5 px-3 py-2 hover:bg-white/10 transition-colors cursor-pointer">
                  <input
                    v-model="localSettings.cursorStyle"
                    type="radio"
                    value="line"
                    class="mr-2 text-terminal-colors-blue focus:ring-terminal-colors-blue"
                  />
                  <span class="text-terminal-text-primary">Line |</span>
                </label>
                <label class="flex items-center rounded-lg border border-terminal-border-primary/50 bg-white/5 px-3 py-2 hover:bg-white/10 transition-colors cursor-pointer">
                  <input
                    v-model="localSettings.cursorStyle"
                    type="radio"
                    value="block"
                    class="mr-2 text-terminal-colors-blue focus:ring-terminal-colors-blue"
                  />
                  <span class="text-terminal-text-primary">Block █</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <!-- Visual Effects -->
        <div class="rounded-xl border border-terminal-border-primary/60 bg-black/15 p-4 md:p-5">
          <h3 class="text-lg font-semibold text-terminal-text-primary mb-3">Visual Effects</h3>
          <div class="space-y-3">
            <label class="flex items-center rounded-lg border border-terminal-border-primary/50 bg-white/5 px-3 py-2 hover:bg-white/10 transition-colors cursor-pointer">
              <input
                v-model="localSettings.glowEffect"
                type="checkbox"
                class="mr-3 text-terminal-colors-blue focus:ring-terminal-colors-blue rounded"
              />
              <span class="text-terminal-text-primary">Neon Glow Effect</span>
            </label>

            <label class="flex items-center rounded-lg border border-terminal-border-primary/50 bg-white/5 px-3 py-2 hover:bg-white/10 transition-colors cursor-pointer">
              <input
                v-model="localSettings.glassEffect"
                type="checkbox"
                class="mr-3 text-terminal-colors-blue focus:ring-terminal-colors-blue rounded"
              />
              <span class="text-terminal-text-primary">Glass/Blur Effect</span>
            </label>

            <label class="flex items-center rounded-lg border border-terminal-border-primary/50 bg-white/5 px-3 py-2 hover:bg-white/10 transition-colors cursor-pointer">
              <input
                v-model="localSettings.showHints"
                type="checkbox"
                class="mr-3 text-terminal-colors-blue focus:ring-terminal-colors-blue rounded"
              />
              <span class="text-terminal-text-primary">Show Input Hints</span>
            </label>
          </div>
        </div>

        <!-- Animation Settings -->
        <div class="rounded-xl border border-terminal-border-primary/60 bg-black/15 p-4 md:p-5">
          <h3 class="text-lg font-semibold text-terminal-text-primary mb-3">Animations</h3>
          <div>
            <label class="block text-sm font-medium text-terminal-text-secondary mb-2">Animation Speed</label>
            <select
              v-model="localSettings.animationSpeed"
              class="w-full bg-terminal-bg-tertiary border border-terminal-border-primary rounded-lg px-3 py-2.5 text-terminal-text-primary focus:outline-none focus:ring-2 focus:ring-terminal-colors-blue"
            >
              <option value="slow">Slow</option>
              <option value="normal">Normal</option>
              <option value="fast">Fast</option>
              <option value="none">Disabled</option>
            </select>
          </div>
        </div>

        <!-- Preview -->
        <div class="rounded-xl border border-terminal-border-primary/60 bg-black/15 p-4 md:p-5">
          <h3 class="text-lg font-semibold text-terminal-text-primary mb-3">Preview</h3>
          <div 
            class="bg-terminal-bg-primary border border-terminal-border-primary rounded-lg p-4 shadow-inner"
            :style="{ 
              fontFamily: getFontFamily(localSettings.fontFamily),
              fontSize: localSettings.fontSize + 'px',
              lineHeight: localSettings.lineHeight
            }"
          >
            <div class="text-terminal-colors-green mb-2">user@terminuxt:~$ help</div>
            <div class="text-terminal-text-primary pl-4">Available commands: get, post, put, delete</div>
            <div class="flex items-center text-terminal-colors-green mt-2">
              <span class="text-terminal-text-secondary">user@terminuxt:~$ </span>
              <span 
                class="ml-1"
                :class="localSettings.glowEffect ? 'neon-glow' : ''"
              >
                {{ localSettings.cursorStyle === 'block' ? '█' : '|' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex flex-col-reverse md:flex-row md:justify-end gap-3 mt-6 pt-6 border-t border-terminal-border-primary">
        <button
          @click="resetToDefaults"
          class="px-4 py-2.5 bg-terminal-bg-tertiary border border-terminal-border-primary rounded-lg text-terminal-text-secondary hover:text-terminal-text-primary hover:bg-white/5 transition-colors"
        >
          Reset to Defaults
        </button>
        <button
          @click="applySettings"
          class="px-4 py-2.5 bg-terminal-colors-blue text-white rounded-lg hover:bg-terminal-colors-blue/80 transition-colors shadow-[0_8px_24px_rgba(88,166,255,0.35)]"
        >
          Apply Settings
        </button>
      </div>
    </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { XMarkIcon } from '@heroicons/vue/24/outline'

const props = defineProps({
  settings: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update-settings', 'close'])

const localSettings = reactive({ ...props.settings })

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

const resetToDefaults = () => {
  Object.assign(localSettings, {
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
}

const applySettings = () => {
  emit('update-settings', { ...localSettings })
  emit('close')
}
</script>

<style scoped>
.slider::-webkit-slider-thumb {
  appearance: none;
  height: 16px;
  width: 16px;
  border-radius: 50%;
  background: #58a6ff;
  cursor: pointer;
}

.slider::-moz-range-thumb {
  height: 16px;
  width: 16px;
  border-radius: 50%;
  background: #58a6ff;
  cursor: pointer;
  border: none;
}
</style>