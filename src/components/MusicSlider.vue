<script setup lang="ts">
import MusicInfo from '@/components/MusicInfo.vue';
import { useTouchOrWheel } from '@/mixins/sharedApi.ts';
import { reactive, ref } from 'vue';
import { useGenerateId } from 'vue-mdbootstrap';

const scrollOffset = ref<number>(0);
const slider = reactive({
  contentId: useGenerateId(),
  contentWidth: 0,
  wrapperWidth: 0,
});

const { touchHandler, wheelHandler } = useTouchOrWheel(slider, scrollOffset);
</script>

<template>
  <div class="music-slider w-full relative">
    <div
      v-touch="{ left: touchHandler, right: touchHandler }"
      class="slider-container"
      @wheel="wheelHandler"
    >
      <div :id="slider.contentId" class="slider-wrapper">
        <div class="slider-item">
          <MusicInfo
            class="bg-indigo-900 text-light h-full"
            text="Listen to your favorite artists and albums whenever and wherever, online and offline."
            title="Unlimited music now"
          >
            <template #button>
              <BsButton
                color="primary"
                size="sm"
                @click="$notification.add('You can implement LISTEN NOW on your own.')"
              >
                LISTEN NOW
              </BsButton>
            </template>
          </MusicInfo>
        </div>
        <div class="slider-item">
          <MusicInfo
            class="bg-cyan-800 text-light h-full"
            text="Foster the People"
            title="Supermodel"
          >
            <template #button>
              <BsButton
                color="light"
                outlined
                size="sm"
                @click="$notification.add('You can implement START RADIO on your own.')"
              >
                START RADIO
              </BsButton>
            </template>
            <template #media>
              <div class="card-image p-4 ps-1">
                <img alt="Supermodel" class="rounded h-32.5" src="/images/foster.jpg" />
              </div>
            </template>
          </MusicInfo>
        </div>
        <div class="slider-item">
          <MusicInfo
            class="bg-rose-800 text-light h-full"
            text="Ellie Golding"
            title="Halcyon Days"
          >
            <template #button>
              <div>
                <BsButton
                  color="light"
                  icon="play_arrow"
                  mode="icon"
                  outlined
                  size="sm"
                  @click="$notification.add('You can implement this on your own.')"
                />
              </div>
            </template>
            <template #media>
              <div class="card-image p-4 ps-1">
                <img alt="Halcyon Days" class="rounded h-32.5" src="/images/halcyon.jpg" />
              </div>
            </template>
          </MusicInfo>
        </div>
      </div>
    </div>
  </div>
</template>
