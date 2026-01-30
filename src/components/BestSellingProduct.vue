<script setup lang="ts">
import type { IArrayStore, TProgressBarOptionProps } from 'vue-mdbootstrap';

defineProps<{ source: IArrayStore }>();

const progressProps = {
  height: '.25rem',
  valuePosition: 'end',
  showValue: true,
} satisfies TProgressBarOptionProps;
</script>

<template>
  <div class="max-w-full overflow-x-auto pb-2">
    <table class="table min-w-full w-max">
      <thead>
        <tr class="*:text-start *:font-semibold [&>th]:p-2 border-b border-neutral-400 bg-gray-100">
          <th class="ps-4!">Best Selling Products</th>
          <th>Price</th>
          <th>Orders</th>
          <th class="pe-4!">Revenue</th>
        </tr>
      </thead>
      <tbody class="align-middle text-sm">
        <tr
          v-for="item in source.dataItems"
          :key="item.id as string"
          class="[&>td]:p-2 border-b"
        >
          <td class="ps-4!">
            <div class="flex items-center relative">
              <img :alt="item.product as string" :src="item.image as string" width="60" />
              <div class="ms-3">
                <a
                  class="block font-weight-semibold text-nowrap text-blue-600 hover:underline underline-offset-2"
                  href="#"
                >
                  {{ item.product }}
                </a>
                <div class="text-subtle-secondary small">{{ item.category }}</div>
              </div>
            </div>
          </td>
          <td>{{ item.price }}</td>
          <td>{{ item.orders }}</td>
          <td class="pe-4!">
            <BsProgressBar
              v-bind="progressProps"
              :model-value="item.revenue as number"
              style="--md-progress-font-size: 0.7rem"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
