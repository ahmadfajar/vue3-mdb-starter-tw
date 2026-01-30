<script setup lang="ts">
import type { TBoardItemProps } from '@/components/types';
import { computed } from 'vue';

const props = defineProps<TBoardItemProps>();
const styles = computed(() => ({
  'background-image': props.imgSrc ? `url(${props.imgSrc})` : undefined,
}));
</script>

<template>
  <BsCard class="w-89" shadow>
    <div :style="styles" class="card-img-top flex items-end h-35 bg-cover bg-no-repeat p-2">
      <div class="avatar-group">
        <BsAvatar
          v-for="src in avatarSrc"
          :img-src="src"
          :key="src"
          border="1"
          border-color="light"
          circle
          size="32"
        />
      </div>
    </div>
    <BsCardBody>
      <BsCardContent type="title">{{ title }}</BsCardContent>
      <BsCardContent class="mb-2">{{ description }}</BsCardContent>
      <div class="flex text-subtle-secondary">
        <div class="inline-flex">
          <BsFontawesomeIcon class="self-center" icon="list-check" size="16" />
          <span class="text-sm w-12.5 ps-2">{{ taskCount }}</span>
        </div>
        <div class="inline-flex">
          <BsFontawesomeIcon class="self-center" icon="comment" size="16" />
          <span class="text-sm w-12.5 ps-2">{{ commentCount }}</span>
        </div>
        <div class="inline-flex md-link">
          <BsIcon icon="thumb_up" size="20" />
          <span class="text-sm w-12.5 ps-2">{{ likeCount }}</span>
        </div>
        <div class="inline-flex md-link">
          <BsIcon icon="thumb_down" size="20" />
          <span class="text-sm w-12.5 ps-2">{{ dislikeCount }}</span>
        </div>
      </div>
    </BsCardBody>
  </BsCard>
</template>
