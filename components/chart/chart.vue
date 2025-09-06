<script setup>
import { ref } from 'vue'
import { Line, Bar, Doughnut, Pie } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LineElement,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement
} from 'chart.js'
import { useGetPost } from '~/stores/api/Post'

ChartJS.register(Title, Tooltip, Legend, LineElement, BarElement, ArcElement, CategoryScale, LinearScale, PointElement)


const labels = ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'می', 'ژوئن']

// const lineData = ref({
//   labels,
//   datasets: [{
//     label: 'خطی',
//     data: [12, 19, 14, 21, 17, 23],
//     borderColor: 'rgb(59, 130, 246)',
//     backgroundColor: 'rgba(59, 130, 246, 0.2)',
//     tension: 0.4
//   }]
// })

// const barData = ref({
//   labels,
//   datasets: [{
//     label: 'ستونی',
//     data: [5, 10, 8, 12, 9, 15],
//     backgroundColor: 'rgba(16, 185, 129, 0.6)',
//     borderColor: 'rgb(16, 185, 129)',
//     borderWidth: 1
//   }]
// })

// const doughnutData = ref({
//   labels: ['قرمز', 'آبی', 'سبز'],
//   datasets: [{
//     label: 'دونات',
//     data: [30, 50, 20],
//     backgroundColor: ['rgb(239, 68, 68)', 'rgb(59, 130, 246)', 'rgb(34, 197, 94)']
//   }]
// })


const posts = useGetPost()
onBeforeMount(()=>{
  posts.getPost()
})
const tagCounts = computed(() => {
  return posts.posts.reduce((acc, post) => {
    post.tags.forEach(tag => {
      acc[tag] = (acc[tag] || 0) + 1
    })
    return acc
  }, {})
})
const showData = ref([])
Object.entries(tagCounts.value).forEach(([tag, count]) => {
  showData.value.push({tag, count})
})

console.log(showData.value)

const pieData = ref({
  labels: Object.keys(tagCounts.value),
  datasets: [{
    label: 'دایره‌ای',
    data: Object.values(tagCounts.value),
    backgroundColor: ['#f87171', '#60a5fa', '#34d399', '#facc15','orange']
  }]
})




const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top'
    },
    title: {
      display: true,
      text: 'نمودار فیک'
    }
  }
}
</script>

<template>
    <client-only>
        <div class="grid grid-cols-2 gap-8 p-4 w-full m-4">
            <!-- <div class="border p-2"><Line :data="lineData" :options="options" /></div>
            <div class="border p-2"><Bar :data="barData" :options="options" /></div>
            <div class="border p-2"><Doughnut :data="doughnutData" :options="options" /></div> -->
            <div class="border p-2">
              <p v-for="value in showData">{{ value.tag + ' :  ' + value.count}}</p>
            </div>
            <div class="border p-2"><Pie :data="pieData" :options="options" /></div>
        </div>
    </client-only>
</template>
