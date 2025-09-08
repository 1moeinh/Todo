<script setup>
import { defineAsyncComponent, ref, watch } from 'vue';
import * as echarts from 'echarts';
import geoJson from '~/assets/ir.json';
import provinceData from '~/assets/provinceData.json';


const ECharts = defineAsyncComponent(() => import('vue-echarts'));

// ثبت نقشه ایران
echarts.registerMap('iran', geoJson);

// نگاشت نام‌های فارسی به انگلیسی
const nameMapping = {
  "آذربایجان غربی": "West Azarbaijan",
  "آذربایجان شرقی": "East Azarbaijan",
  "اردبیل": "Ardebil",
  "گیلان": "Gilan",
  "کردستان": "Kordestan",
  "کرمانشاه": "Kermanshah",
  "ایلام": "Ilam",
  "خوزستان": "Khuzestan",
  "خراسان شمالی": "North Khorasan",
  "گلستان": "Golestan",
  "خراسان رضوی": "Razavi Khorasan",
  "خراسان جنوبی": "South Khorasan",
  "سیستان و بلوچستان": "Sistan and Baluchestan",
  "بوشهر": "Bushehr",
  "هرمزگان": "Hormozgan",
  "مازندران": "Mazandaran",
  "سمنان": "Semnan",
  "زنجان": "Zanjan",
  "قزوین": "Qazvin",
  "مرکزی": "Markazi",
  "اصفهان": "Esfahan",
  "چهارمحال و بختیاری": "Chahar Mahall and Bakhtiari",
  "کهگیلویه و بویراحمد": "Kohgiluyeh and Buyer Ahmad",
  "فارس": "Fars",
  "کرمان": "Kerman",
  "همدان": "Hamadan",
  "لرستان": "Lorestan",
  "یزد": "Yazd",
  "قم": "Qom",
  "تهران": "Tehran",
  "البرز": "Alborz"
};


const colorPicker = ref('red'); 
const filterType = ref('registered'); 
const currentColor = ref([]);
const showLable = ref(true)


const updateColors = () => {
  switch (colorPicker.value) {
    case 'red':
      currentColor.value = ['#ff1100', '#ff3526', '#ff584d', '#f7aba6'];
      break;
    case 'blue':
      currentColor.value = ['#0202fa', '#3d3dff', '#6d6df7', '#ababff'];
      break;
    case 'green':
      currentColor.value = ['#11ad00', '#3aa82d', '#5ba852', '#80ab7b'];
      break;
    default:
      currentColor.value = ['#ff1100', '#ff3526', '#ff584d', '#f7aba6'];
      break;
  }
};


updateColors();


const getAreaColor = (province) => {
  const value = filterType.value === 'registered' ? province.registered : province.participants;
  if (value > 750) return currentColor.value[0];
  if (value > 500 && value <= 750) return currentColor.value[1];
  if (value > 250 && value <= 500) return currentColor.value[2];
  return currentColor.value[3];
};

// آماده‌سازی داده‌های سری
const seriesData = ref(provinceData.map(province => ({
  name: nameMapping[province.name] || province.name,
  value: filterType.value === 'registered' ? province.registered : province.participants,
  label: {
    show: showLable.value,
    formatter: province.name
  },
  itemStyle: {
    areaColor: getAreaColor(province)
  }
})));

// تنظیمات نقشه به‌صورت reactive
const option = ref({
  tooltip: {
    trigger: 'item',
    formatter: params => {
      const province = provinceData.find(p => nameMapping[p.name] === params.name || p.name === params.name);
      return province
        ? `${province.name}<br/>ثبت‌نام‌کننده: ${province.registered}<br/>شرکت‌کننده: ${province.participants}`
        : params.name;
    }
  },
  geo: {
    map: 'iran',
    roam: false,
    itemStyle: {
      normal: {
        areaColor: '#909190',
        borderColor: '#111'
      },
      emphasis: {
        areaColor: '#909190'
      }
    },
    label: {
      show: false,
      fontSize: 10,
      color: '#fff',
      fontFamily: 'Vazir, sans-serif'
    }
  },
  series: [
    {
      type: 'map',
      map: 'iran',
      roam: false,
      nameProperty: 'name',
      data: seriesData.value,
      label: {
        show: true,
        fontSize: 10,
        color: '#fff',
        fontFamily: 'Vazir, sans-serif',
        formatter: params => {
          const province = provinceData.find(p => nameMapping[p.name] === params.name || p.name === params.name);
          return province ? province.name : params.name;
        }
      },
      itemStyle: {
        emphasis: {
          areaColor: '#909190'
        }
      }
    }
  ]
});


watch([colorPicker, filterType,showLable], () => {
  updateColors();
  seriesData.value = provinceData.map(province => ({
    name: nameMapping[province.name] || province.name,
    value: filterType.value === 'registered' ? province.registered : province.participants,
    label: {
      show: showLable.value,
      formatter: province.name
    },
    itemStyle: {
      areaColor: getAreaColor(province)
    }
  }));
  option.value.series[0].data = seriesData.value;
});
</script>

<template>
  <div>
    <div class="select-container">
      <div class="formControl">
        <label for="">انتخاب رنگ نقشه :</label>
        <select style="margin-top: 10px;" v-model="colorPicker">
          <option value="" disabled>انتخاب رنگ</option>
          <option value="red">قرمز</option>
          <option value="blue">آبی</option>
          <option value="green">سبز</option>
        </select>
      </div>
      <div class="formControl">
        <label for="">فیلتر براساس شاخص :</label>
        <select style="margin-top: 10px;" v-model="filterType">
          <option value="" disabled>انتخاب نوع شاخص</option>
          <option value="registered">بر اساس ثبت‌نام‌کنندگان</option>
          <option value="participants">بر اساس شرکت‌کنندگان</option>
        </select>
      </div>
      <label v-if="!showLable" for="showLable">نمایش نام استان ها</label>
      <label v-if="showLable" for="showLable">عدم نمایش نام استان ها</label>
      <input style="margin-right: 10px;" type="checkbox" name="" v-model="showLable" id="showLable">

      <div class="holder">
        <div>
          <div class="numbers">249 - 0</div>
          <div class="numbers">499 - 250</div>
          <div class="numbers">749 - 500</div>
          <div class="numbers">1000 - 750</div>
        </div>
        <div>
          <div class="color" v-for="(value, index) in currentColor.slice().reverse()" :key="index" :style="{ backgroundColor: value }"></div>
        </div>
      </div>
    </div>
  </div>
  <client-only>
    <ECharts :option="option" style="height: 800px; width: 1000px;" />
  </client-only>
  
</template>

<style scoped>
@font-face {
  font-family: 'Vazir';
  src: url('~/assets/fonts/Vazir.woff2') format('woff2');
}

.formControl{
  margin: 20px 10px;
}

label{
  width: 10rem;
  margin-right: 10px;
  cursor: pointer;
}

.select-container {
  margin-bottom: 15px;
  align-items: center;
  width: 14rem;
}

select , input{
  padding: 8px;
  font-family: 'Vazir', sans-serif;
  border-radius: 5px;
  border: 1px solid #ccc;
  background-color: #fff;
  cursor: pointer;
}

select:focus {
  outline: none;
  border-color: #3498db;
}


.holder{
  display: flex;
  height: 4rem;
  width: 20rem;
  margin-top: 15rem;
  margin-right: 10px;
}

.numbers{
 width: 5rem;
 border: 0.1px solid rgb(177, 176, 176);
 text-align: center;
 padding-top: 1rem;
 height: 2.7rem;
}

.color{
  width: 5rem;
  height: 2.7rem;
  border: 0.1px solid rgb(177, 176, 176);
}
</style>