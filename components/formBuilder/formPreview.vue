<template>
    <div class="form-preview">
      <form @submit.prevent>
        <div v-for="field in fields" :key="field.id" class="field">
          <div v-if="isFieldVisible(field)">
            <label>
              {{ field.label }}
              <span v-if="field.required" class="required">*</span>
            </label>
            <input
              v-if="field.type === 'text'"
              type="text"
              v-model="formValues[field.id]"
              :required="field.required"
            />
            <input
              v-if="field.type === 'number'"
              type="number"
              v-model.number="formValues[field.id]"
              :required="field.required"
            />
            <select
              v-if="field.type === 'select'"
              v-model="formValues[field.id]"
              :required="field.required"
            >
              <option value="">انتخاب کنید</option>
              <option v-for="(option, index) in field.options" :key="index" :value="index + 1">
                {{ option }}
              </option>
            </select>
            <div v-if="field.type === 'radio'" class="radio-group">
              <label v-for="(option, index) in field.options" :key="index">
                <input
                  type="radio"
                  :name="field.id"
                  :value="index + 1"
                  v-model="formValues[field.id]"
                  :required="field.required"
                />
                {{ option }}
              </label>
            </div>
          </div>
        </div>
        <button type="submit">ارسال</button>
      </form>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue';
  
  const props = defineProps({
    fields: Array,
    formValues: Object,
  });
  const emit = defineEmits(['update:form-values']);
  

  const formValues = computed({
    get: () => props.formValues,
    set: (value) => emit('update:form-values', value),
  });
  
  // بررسی وابستگی فیلدها
//   const isFieldVisible = (field) => {
//     if (!field.dependencies || field.dependencies.length === 0) return true;
//     return field.dependencies.every((dep) => {
//       return formValues.value[dep.field] === dep.value;
//     });
//   };

  function isFieldVisible(field) {
    if (!field.visibility || !field.visibility.dependsOn) return true;

    const parentValue = this.formValues[field.visibility.dependsOn];
    return parentValue == field.visibility.value;
  }
  </script>
  
  <style scoped>
  .form-preview {
    padding: 10px;
  }
  .field {
    margin-bottom: 15px;
  }
  .required {
    color: red;
  }
  .radio-group {
    display: flex;
    gap: 10px;
  }

  input{
    outline: none;
    border: 1px solid gray;
    margin: 10px 0;
  }
  button{
    background: rgb(66, 66, 224);
    padding: 7px;
    color: white;
    border-radius: 5px;
  }
  </style>