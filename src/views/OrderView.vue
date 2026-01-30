<script setup lang="ts">
import OrdersTable from '@/components/OrdersTable.vue';
import { populate, type TOrderRecord } from '@/stores/orderStores';
import { onMounted, ref, shallowRef } from 'vue';

const ordersData = shallowRef<TOrderRecord[]>([]);
const search = ref<string>();
const paymentMenus = ref([
  {
    text: 'Payment Status',
    label: 'All',
    active: true,
  },
  {
    text: 'Paid',
    active: false,
  },
  {
    text: 'Unpaid',
    active: false,
  },
  {
    text: 'Pending',
    active: false,
  },
  {
    text: 'Failed',
    active: false,
  },
]);
const orderStatusMenus = ref([
  {
    text: 'Order Status',
    label: 'All',
    active: true,
  },
  {
    text: 'Delivered',
    active: false,
  },
  {
    text: 'Shipped',
    active: false,
  },
  {
    text: 'Processing',
    active: false,
  },
  {
    text: 'Cancelled',
    active: false,
  },
]);

onMounted(async () => {
  const data = await populate(25);
  data.sort('orderId', 'desc');
  ordersData.value = data.dataItems as TOrderRecord[];
});
</script>

<template>
  <div class="my-6">
    <h1>Orders</h1>
    <div class="mt-6">
      <div class="row mb-6 items-center">
        <div class="col-xl-4 xl:order-1">
          <div class="flex justify-end md-gap-x-2">
            <BsDropdownMenu placement="bottom-right" space="3">
              <BsButton color="primary" outlined title="Export order" size="sm">Export</BsButton>
              <template #content>
                <BsListView>
                  <div class="dropdown-menu text-sm">
                    <div class="dropdown-header">OPTIONS</div>
                    <a class="dropdown-item rounded" href="#">
                      <BsIcon icon="content_copy" size="24" />
                      <span class="ms-4">Copy</span>
                    </a>
                    <a class="dropdown-item rounded" href="#">
                      <BsIcon icon="print_outlined" size="24" />
                      <span class="ms-4">Print</span>
                    </a>
                    <div class="dropdown-divider"></div>
                    <div class="dropdown-header">DOWNLOAD OPTIONS</div>
                    <a class="dropdown-item rounded" href="#">
                      <BsAvatar img-src="/images/excel-icon.svg" size="20" />
                      <span class="ms-4">Excel</span>
                    </a>
                    <a class="dropdown-item rounded" href="#">
                      <BsAvatar img-src="/images/csv-icon.svg" size="20" />
                      <span class="ms-4">CSV</span>
                    </a>
                    <a class="dropdown-item rounded" href="#">
                      <BsAvatar img-src="/images/pdf-icon.svg" size="20" />
                      <span class="ms-4">PDF</span>
                    </a>
                  </div>
                </BsListView>
              </template>
            </BsDropdownMenu>
            <BsButton color="primary" icon="add" icon-size="18" title="Add new order" size="sm">
              New Order
            </BsButton>
          </div>
        </div>
        <div class="col-xl-8 mt-3 xl:mt-0">
          <div class="row items-center">
            <div class="col-md-6 col-xl-auto md:order-1">
              <div class="flex justify-end md-gap-x-1">
                <BsDropdownMenu space="1">
                  <BsChip outlined>
                    <span>{{ paymentMenus.find((it) => it.active)?.text }}</span>
                    <span class="caret-down ms-2"></span>
                  </BsChip>
                  <template #content>
                    <BsListView item-rounded style="width: 158px">
                      <BsListNav>
                        <BsListNavItem
                          v-for="item in paymentMenus"
                          v-model:active="item.active"
                          :key="item.text"
                          :label="item.label ?? item.text"
                        />
                      </BsListNav>
                    </BsListView>
                  </template>
                </BsDropdownMenu>
                <BsDropdownMenu space="1">
                  <BsChip outlined>
                    <span>{{ orderStatusMenus.find((it) => it.active === true)?.text }}</span>
                    <span class="caret-down ms-2"></span>
                  </BsChip>
                  <template #content>
                    <BsListView item-rounded style="width: 138px">
                      <BsListNav>
                        <BsListNavItem
                          v-for="item in orderStatusMenus"
                          v-model:active="item.active"
                          :key="item.text"
                          :label="item.label ?? item.text"
                        />
                      </BsListNav>
                    </BsListView>
                  </template>
                </BsDropdownMenu>
              </div>
            </div>
            <div class="col-md-6 col-xl-auto mt-3 md:mt-0">
              <BsSearchField
                v-model="search"
                placeholder="Search orders"
                style="--md-searchbox-padding-y: 0"
              />
            </div>
          </div>
        </div>
      </div>
      <OrdersTable :sources="ordersData" />
    </div>
  </div>
</template>
