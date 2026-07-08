<template>
    <div class="form-builder w-full">
      <div class="field-list">
        <h3>فیلدهای قابل انتخاب</h3>
        <draggable
          :list="availableFields"
          :group="{ name: 'fields', pull: 'clone', put: false }"
          item-key="type"
          class="field-items"
        >
          <template #item="{ element }">
            <div class="field-item">{{ element.label }}</div>
          </template>
        </draggable>
      </div>
  
      <div class="canvas">
        <h3>ساخت فرم</h3>
        <draggable
          :list="formFields"
          group="fields"
          item-key="id"
          class="form-canvas"
          @add="onFieldAdd"
        >
          <template #item="{ element, index }">
            <div class="form-field">
              <div class="field-config">
                <span>{{ element.label }} ({{ element.type }})</span>
                <label>
                  اجباری:
                  <input type="checkbox" v-model="element.required" />
                </label>
                <!--dependencies-->
                <div class="field-visibility">
                    <label>نمایش فقط وقتی که:</label>
                    <select v-model="element.visibility.dependsOn">
                        <option :value="null">هیچ</option>
                        <div v-for="f in formFields">
                            <option v-if="f.id !== element.id" :value="f.id" :key="f.id">
                                {{ f.label }}
                            </option>
                        </div>
                    </select>

                    <input
                        v-if="element.visibility.dependsOn"
                        type="text"
                        v-model="element.visibility.value"
                        placeholder="مقدار شرط (مثلا 3)"
                    />
                </div>

                <div v-if="element.type === 'select' || element.type === 'radio'">
                  <label>گزینه‌ها (کاما جدا کنید):</label>
                  <input
                    type="text"
                    v-model="element.optionsString"
                    @change="updateOptions(element)"
                    placeholder="مثال: گزینه 1,گزینه 2"
                  />
                </div>

                <button @click="removeField(index)">حذف</button>
              </div>
            </div>
          </template>
        </draggable>
      </div>

      <div class="preview">
        <h3>پیش‌نمایش فرم</h3>
        <form-preview :fields="formFields" :form-values="formValues" @update:form-values="formValues = $event" />
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  import draggable from 'vuedraggable';
  import FormPreview from './formPreview.vue';
  
  const availableFields = ref([
    { type: 'text', label: 'Input Text' , visibility: {dependsOn: null, value: "" }},
    { type: 'number', label: 'Input Number' , visibility: {dependsOn: null, value: "" } },
    { type: 'select', label: 'Select', options: [] , visibility: {dependsOn: null, value: "" }},
    { type: 'radio', label: 'Radio', options: [] , visibility: {dependsOn: null, value: "" }},
  ]);
  
  const formFields = ref([]);
  
  const formValues = ref({});
  
  const onFieldAdd = (event) => {
      const newField = { ...availableFields.value[event.oldIndex], id: Date.now() };
    if (newField.type === 'select' || newField.type === 'radio') {
      newField.optionsString = '';
      newField.options = [];
    }
    newField.required = false;
    newField.dependencies = [];
    formFields.value[event.newIndex] = newField;
  };
  
  const updateOptions = (field) => {
    field.options = field.optionsString.split(',').map((opt) => opt.trim()).filter((opt) => opt);
  };
  
  const removeField = (index) => {
    formFields.value.splice(index, 1);
  };
  </script>
  
  <style scoped>
  .form-builder {
    display: flex;
    gap: 20px;
    padding: 20px;
  }
  .field-list, .canvas, .preview {
    flex: 1;
    border: 1px solid #ccc;
    padding: 40px;
    min-height: 400px;
  }
  .field-item {
    padding: 10px;
    background: #f0f0f0;
    margin: 5px;
    cursor: move;
  }
  .form-canvas {
    min-height: 300px;
  }
  .form-field {
    padding: 10px;
    border: 1px solid #ddd;
    margin: 5px;
    background: #fff;
  }
  .field-config {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  
  input{
    outline: none;
    border: 1px solid gray;
  }
  </style>