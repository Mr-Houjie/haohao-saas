<script setup>
</script>

<template>
  <section class="pr-[20px]">
    <nav
      class="sticky flex justify-between w-full top-0 px-[6px] py-[20px] bg-(--color-bg)/95 z-10 leading-none backdrop-blur">
      <div class="text-[20px] font-bold leading-[30px]">
        <span>客源中心</span>
      </div>
      <div>
        <div
          class="flex items-center gap-[4px] rounded-full px-[12px] py-[8px] font-bold cursor-pointer text-white bg-black text-[14px] transition-transform hover:scale-105"
          @click="formStore.show">
          <IconBase width="18" height="18" name="plus" />
          <span>添加客源</span>
        </div>
      </div>
    </nav>
    <div class="bg-white px-[20px] py-[12px] mb-[16px] rounded">
      <div class="items-center justify-between gap-x-4">
        <div class="mb-[8px]">
          <h5>筛选</h5>
        </div>
        <a-form layout="inline" :model="formState" @finish="handleFinish" @finishFailed="handleFinishFailed">
          <a-form-item>
            <a-input v-model:value="formState.user" placeholder="Username" />
          </a-form-item>
          <a-form-item>
            <a-input v-model:value="formState.password" type="password" placeholder="Password" />
          </a-form-item>
          <a-form-item>
            <a-button type="primary" html-type="submit">
              搜索
            </a-button>
          </a-form-item>
        </a-form>
      </div>
    </div>
    <div class="bg-white rounded px-[20px] py-[12px]">
      <h5>房源列表</h5>

      <div class="mt-[20px]">
        <a-table :columns="columns" :data-source="data" bordered>
          <template #bodyCell="{ column, text }">
            <template v-if="column.dataIndex === 'name'">
              <a href="javascript:;">{{ text }}</a>
            </template>
          </template>
        </a-table>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive } from 'vue';
import { useClientFormStore } from '@/stores/form';
const formStore = useClientFormStore()

const sharedOnCell = (_, index) => {
  if (index === 4) {
    return {
      colSpan: 0,
    };
  }
};
const data = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    tel: '0571-22098909',
    phone: 18889898989,
    address: 'New York No. 1 Lake Park',
  },
  {
    key: '2',
    name: 'Jim Green',
    tel: '0571-22098333',
    phone: 18889898888,
    age: 42,
    address: 'London No. 1 Lake Park',
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    tel: '0575-22098909',
    phone: 18900010002,
    address: 'Sidney No. 1 Lake Park',
  },
  {
    key: '4',
    name: 'Jim Red',
    age: 18,
    tel: '0575-22098909',
    phone: 18900010002,
    address: 'London No. 2 Lake Park',
  },
  {
    key: '5',
    name: 'Jake White',
    age: 18,
    tel: '0575-22098909',
    phone: 18900010002,
    address: 'Dublin No. 2 Lake Park',
  },
];
const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    customCell: (_, index) => ({
      colSpan: index < 4 ? 1 : 5,
    }),
  },
  {
    title: 'Age',
    dataIndex: 'age',
    customCell: sharedOnCell,
  },
  {
    title: 'Home phone',
    colSpan: 2,
    dataIndex: 'tel',
    customCell: (_, index) => {
      if (index === 2) {
        return {
          rowSpan: 2,
        };
      }
      // These two are merged into above cell
      if (index === 3) {
        return {
          rowSpan: 0,
        };
      }
      if (index === 4) {
        return {
          colSpan: 0,
        };
      }
    },
  },
  {
    title: 'Phone',
    colSpan: 0,
    dataIndex: 'phone',
    customCell: sharedOnCell,
  },
  {
    title: 'Address',
    dataIndex: 'address',
    customCell: sharedOnCell,
  },
];

const formState = reactive({
  user: '',
  password: '',
});
const handleFinish = values => {
  console.log(values, formState);
};
const handleFinishFailed = errors => {
  console.log(errors);
};
</script>
