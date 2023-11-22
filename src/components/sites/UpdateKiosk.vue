<script>
import { mapActions, mapGetters } from "vuex";
import {
  required,
  sameAs,
  minLength,
  requiredIf,
} from "vuelidate/lib/validators";
import Multiselect from "vue-multiselect";
import DatePicker from "vue2-datepicker";
import Collapsible from "vue-collapsible-component";
import moment from "moment";

export default {
  name: "UpdateActionForm",
  components: { Multiselect, DatePicker, Collapsible },
  props: ["modal_id"],
  data() {
    return {
      isPasswordSettingsOpened : false,
      kioskId: null,
      serial_number: null,
      timeZoneName: null,
      current_kiosk_password: null,
      old_kiosk_password: null,
      dateFormatOptions:['yyyy-MM-dd','dd-MM-yyyy','MM-dd-yyyy'],
      form: {
        kiosk: {
          name: null,
          area_id: null,
        },
        kiosk_setting: {
          temperature_offset: 0,
          kiosk_brightness: 65,
          schedule_reboot: null,
          kiosk_volume: 50,
          kiosk_password: null,
          confirm_kiosk_password: null,
          temperature_display_unit: null,
          time_zone: null,
          schedule_reboot_time: "03:00",
          system_fan: 0,
          enable_company_logo: 1,
          living_body: 1,
          card_logo_image: "",
          date_format: "yyyy-mm-dd",
          show_status_bar: 0,
          rfid_counter: 5,
          weigand_output_type: 26,
          custom_smtp_server: 0,
          smtp_address: null,
          smtp_username: null,
          smtp_password: null,
          smtp_port: null,
          smtp_tls: 0,
          smtp_ssl: 0,
        },
      },
      submitted: false,
      timezoneObject: null,
    };
  },
  destroyed(){
    this.isPasswordSettingsOpened = false;
  },
  validations: {
    form: {
      kiosk: {
        name: { required },
        area_id: { required },
      },
      kiosk_setting: {
        kiosk_password: { minLength: minLength(6) },
        confirm_kiosk_password: { sameAsPassword: sameAs("kiosk_password") },
        smtp_port: {
          required: requiredIf(function() {
            return this.form.kiosk_setting.custom_smtp_server;
          }),
        },
        smtp_address: {
          required: requiredIf(function() {
            return this.form.kiosk_setting.custom_smtp_server;
          }),
        },
        smtp_username: {
          required: requiredIf(function() {
            return this.form.kiosk_setting.custom_smtp_server;
          }),
        },
        smtp_password: {
          required: requiredIf(function() {
            return this.form.kiosk_setting.custom_smtp_server;
          }),
        },
      },
    },
  },
  computed: {
    ...mapGetters("modal", ["getModalInfo", "getModalState"]),
    ...mapGetters("sites", ["getLoading", "getSites", "getAreas"]),
    ...mapGetters("kiosks", ["getLoading", "getKiosksSettings"]),
    ...mapGetters("authfack", ["currentEntity"]),
    ...mapGetters("authfack", ["currentEntity"]),
    getPackageType() {
      const { currentEntity } = this;
      return currentEntity && currentEntity.package;
    },
  },
  watch: {
    getModalState(state) {
      state && this.$bvModal.hide(this.modal_id);
    },
  },
  methods: {
    ...mapActions("kiosks", ["updateKiosk"]),
    clearRebootTime(){
      this.form.kiosk_setting.schedule_reboot_time = "00:00:00"
    },
    onSubmit() {
      this.form.kiosk_setting.time_zone = this.timeZoneName
        ? this.timeZoneName
        : null;

      this.submitted = true;
      this.$v.$touch();
      if (this.$v.$invalid) {
        return;
      } else {
        if (
          this.current_kiosk_password ||
          this.form.kiosk_setting.kiosk_password ||
          this.form.kiosk_setting.confirm_kiosk_password
        ) {
          if (
            !this.current_kiosk_password ||
            !this.form.kiosk_setting.kiosk_password ||
            !this.form.kiosk_setting.confirm_kiosk_password
          ) {
            this.$toast.error(
              "To update the password please ensure all fields are filled.",
              {
                position: "top-right",
              }
            );
          }
          if (this.current_kiosk_password != this.old_kiosk_password) {
            this.$toast.error("Current kiosk password is not correct", {
              position: "top-right",
            });
          } else {
            this.updateKiosk({
              id: this.kioskId,
              params: this.form,
            }).then(async() => this.$emit('kioskUpdated'));
          }
        } else {
          this.updateKiosk({
            id: this.kioskId,
            params: this.form,
          }).then(async() => this.$emit('kioskUpdated'));
        }
      }
    },
  },
  beforeMount() {
    this.siteInfoLength =
      this.getModalInfo && Object.keys(this.getModalInfo).length > 0
        ? true
        : false;
    if (this.siteInfoLength) {
      const { id, name, area_id, setting, serial_number } = this.getModalInfo;
      this.kioskId = id;
      this.serial_number = serial_number;
      this.form.kiosk.name = name;
      this.form.kiosk.area_id = area_id;
      this.form.kiosk.package = this.getModalInfo.package;
      setting &&
        setting.length > 0 &&
        setting.map((item) => {
          item.name == "kiosk_password"
            ? (this.old_kiosk_password = item.pivot.value)
            : "";
          item.name == "temperature_display_unit"
            ? (this.form.kiosk_setting.temperature_display_unit =
                item.pivot.value)
            : "";
          item.name == "temperature_offset"
            ? (this.form.kiosk_setting.temperature_offset = Number(
                item.pivot.value
              ))
            : "";
          item.name == "schedule_reboot"
            ? (this.form.kiosk_setting.schedule_reboot =
                item.pivot.value == 1 ? true : false)
            : "";
          item.name == "kiosk_volume"
            ? (this.form.kiosk_setting.kiosk_volume = Number(item.pivot.value))
            : "";
          item.name == "kiosk_brightness"
            ? (this.form.kiosk_setting.kiosk_brightness = Number(
                item.pivot.value
              ))
            : "";
          // new settings
          item.name == "time_zone"
            ? (this.timeZoneName = item.pivot.value)
            : "";
          item.name == "schedule_reboot_time"
            ? (this.form.kiosk_setting.schedule_reboot_time = item.pivot.value)
            : "";
          item.name == "system_fan"
            ? (this.form.kiosk_setting.system_fan =
                item.pivot.value == 1 ? true : false)
            : "";
          item.name == "enable_company_logo"
            ? (this.form.kiosk_setting.enable_company_logo = item.pivot.value)
            : "";
          item.name == "living_body"
            ? (this.form.kiosk_setting.living_body =
                item.pivot.value == 1 ? true : false)
            : "";
          item.name == "date_format"
            ? (this.form.kiosk_setting.date_format =
                item.pivot.value == "yyyy-MM-dd"
                  ? "yyyy-mm-dd"
                  : item.pivot.value)
            : "";
          item.name == "show_status_bar"
            ? (this.form.kiosk_setting.show_status_bar =
                item.pivot.value == 1 ? true : false)
            : "";
          item.name == "kiosk_brightness"
            ? (this.form.kiosk_setting.kiosk_brightness = Number(
                item.pivot.value
              ))
            : "";
          item.name == "rfid_counter"
            ? (this.form.kiosk_setting.rfid_counter = Number(item.pivot.value))
            : "";
          item.name == "weigand_output_type"
            ? (this.form.kiosk_setting.weigand_output_type = item.pivot.value)
            : "";
          item.name == "smtp_address"
            ? (this.form.kiosk_setting.smtp_address = item.pivot.value)
            : "";
          item.name == "smtp_port"
            ? (this.form.kiosk_setting.smtp_port = item.pivot.value)
            : "";
          item.name == "smtp_username"
            ? (this.form.kiosk_setting.smtp_username = item.pivot.value)
            : "";
          item.name == "smtp_password"
            ? (this.form.kiosk_setting.smtp_password = item.pivot.value)
            : "";
          item.name == "smtp_tls"
            ? (this.form.kiosk_setting.smtp_tls =
                item.pivot.value == 1 ? true : false)
            : "";
          item.name == "smtp_ssl"
            ? (this.form.kiosk_setting.smtp_ssl =
                item.pivot.value == 1 ? true : false)
            : "";
          item.name == "custom_smtp_server"
            ? (this.form.kiosk_setting.custom_smtp_server =
                item.pivot.value == 1 ? true : false)
            : "";
        });
    }
    this.timezoneObject = moment.tz.names();
  },
};
</script>

<template>
  <div class="kiosk-form-wrapper">
    <h4 class="allareakiosk-header">Kiosk Settings</h4>
    <div v-if="getPackageType == 'Standalone'">
      <p class="text-danger">
        You have access to update kiosk name only, upgrade to one of our
        <span class="font-weight-bold">cloud</span> packages to access all kiosk
        settings
      </p>
    </div>
    <!-- switchs  -->
    <div class="switchs-wrapper" v-if="getPackageType == 'Cloud'">
      <div class="d-flex align-items-center"
      style="width:415px;">
        <!-- system fan -->
        <b-form-group
        class="  first-one"
          
          label="System Fan"
          label-for="system_fan"
        >
          <b-form-checkbox
            size="md"
            class="switch-gray radio-updateArea"
            id="system_fan"
            switch
            v-model="form.kiosk_setting.system_fan"
          ></b-form-checkbox>
        </b-form-group>
        <div class="line-betwen"></div>
        <!-- schedule reboot -->
        <b-form-group
        class="  second-one"
          label="Schedule Reboot"
          label-for="schedule_reboot"
        >
          <b-form-checkbox
            class="switch-gray radio-updateArea"
            id="schedule_reboot"
            switch
            size="md"
            v-model="form.kiosk_setting.schedule_reboot"
          ></b-form-checkbox>
        </b-form-group>
        <div class="line-betwen"></div>
        <!-- living body -->
        <b-form-group
        class="third-one"
          label="Living Body"
          label-for="living_body"
        >
          <b-form-checkbox
            class="switch-gray radio-updateArea"
            id="living_body"
            switch
            size="md"
            v-model="form.kiosk_setting.living_body"
          ></b-form-checkbox>
        </b-form-group>
      </div>
        <!-- status bar -->
        <b-form-group
          class=" col-lg-6 mt-4 last-one"
          label="Hide Status Bar"
          label-for="status_bar"
        >
          <b-form-checkbox
            class="switch-gray radio-updateArea"
            id="status_bar"
            switch
            size="md"
            v-model="form.kiosk_setting.show_status_bar"
          ></b-form-checkbox>
        </b-form-group>
      
    </div>
    <div class="form-groups multi-inputs">
      <div class="actionsline-inside"></div>
    <!-- name   -->
    <b-form-group>
      <b-form-input
        id="name"
        v-model="form.kiosk.name"
        type="text"
        placeholder="Name"
        :class="{
          'is-invalid': submitted && $v.form.kiosk.name.$error,
        }"
      ></b-form-input>
      <div
        v-if="submitted && !$v.form.kiosk.name.required"
        class="invalid-feedback"
      >
        Name is required.
      </div>
    </b-form-group>
    <!-- date format   -->
    <b-form-group v-if="getPackageType == 'Cloud'">
      <b-form-group>
        <multiselect
          id="date"
          v-model="form.kiosk_setting.date_format"
          :options="dateFormatOptions"
          type="text"
          placeholder="Date format"
          :show-labels="false"
          :allowEmpty="true"
        />
      </b-form-group>
    </b-form-group>
    <!-- timezone  -->
    <b-form-group v-if="getPackageType == 'Cloud'">
      <multiselect
        id="timezone"
        v-model="timeZoneName"
        :options="timezoneObject"
        placeholder="Time Zone"
        :show-labels="false"
        :allowEmpty="true"
        :disabled="true"
      />
    </b-form-group>
    <!-- schedule_reboot_time  -->
    <div class="robot-time" style="width:415px;">
    <b-form-group
      v-if="getPackageType == 'Cloud'"
      
      label-cols-sm="6"
      label-cols-lg="6"
      label="Reboot Time"
      id="robot"
      label-for="time_reboot"
    >
    <i 
      v-if="form.kiosk_setting.schedule_reboot_time"
        :class="{'bg-blue':form.kiosk_setting.schedule_reboot_time!='00:00:00'}"
        class="mdi mdi-clock mdi-24px clock-icon "></i>
        
        <i 
        @click="clearRebootTime()"
        v-if="form.kiosk_setting.schedule_reboot_time !='00:00:00'"
        class="mdi mdi-close-circle mdi-24px close-icon"
        ></i>
        <date-picker
        class="float-right"
          :class="{
            'no-time-width':form.kiosk_setting.schedule_reboot_time == '00:00:00',
            'with-time-width' :form.kiosk_setting.schedule_reboot_time !='00:00:00'
          }"
          v-model="form.kiosk_setting.schedule_reboot_time"
          type="time"
          value-type="format"
          placeholder="Select Time"
        ></date-picker>
    </b-form-group>
  </div>
</div>
    <!-- temp  -->
    <div class="temp-radios">
      <div class="actionsline-inside" ></div>

    <b-form-group
      v-if="getPackageType == 'Cloud'"
      class=" temp-type align-items-center  "
      label="Temperature Unit"
      label-for="temperature"
      style="margin-top:43px;"
      label-cols-sm="12"
      label-cols-lg="12"
    />
    <div class="d-flex align-items-center   custom-radios custom-activeRadio login-mode">
      <b-form-radio
      style="margin-right: 82px;"
        v-model="form.kiosk_setting.temperature_display_unit"
        value="f"

        >°F</b-form-radio
      >
      <b-form-radio
        class="mx-4"
        v-model="form.kiosk_setting.temperature_display_unit"
        value="c"
        >°C</b-form-radio
      >
    </div>
    <!-- weigand output type  -->
    <b-form-group
      v-if="getPackageType == 'Cloud'"
      class="tweigand-output align-items-center"
      label="Weigand Output Type"
      style="margin-top:43px;"
      label-for="temperature"
      label-cols-sm="12"
      label-cols-lg="12"
    />
    <div class="d-flex custom-radios custom-activeRadio login-mode  ">
      <b-form-radio v-model="form.kiosk_setting.weigand_output_type" value="26"
      style="margin-right: 82px;"
      >26</b-form-radio
      >
      <b-form-radio
        class="mx-4"
        v-model="form.kiosk_setting.weigand_output_type"
        value="34"
        >34</b-form-radio
      >
    </div>
  </div>
    <!-- temperature offset  -->
    <div class="actionsline-inside" style="margin-left:36px"></div>
  <div class="all-con" style="margin-left:36px">
    <div
    
      class="d-flex justify-content-between  "
      v-if="getPackageType == 'Cloud'"
      style="width:415px;align-items:center;"
    >
      <h5 class="slider-header">Temperature Offset</h5>
      <div class="average-con"><span>
        {{ form.kiosk_setting.temperature_offset }} °{{
          form.kiosk_setting.temperature_display_unit
        }}
      </span></div>
      
    </div>
    <div class="d-flex align-items-center "
    style="width:415px!important;margin-top:30px;margin-bottom:38px;">
      <b-slider
        v-model="form.kiosk_setting.temperature_offset"
        :min="form.kiosk_setting.temperature_display_unit == 'c' ? -10 : -20"
        :max="form.kiosk_setting.temperature_display_unit == 'c' ? 10 : 20"
        :tooltip-always="false"
        :indicator="false"
        :step="0.1"
        size="is-medium"
        :rounded="true"
      ></b-slider>
    </div>
    <!-- brightness  -->
    <div v-if="getPackageType == 'Cloud'"
    style="width:415px;">
      <div class="d-flex justify-content-between align-items-center"
      style="width:415px;align-items:center;"
>
        <h5 class="slider-header">Brightness</h5>
        <div class="average-con"><span> {{ form.kiosk_setting.kiosk_brightness }} % </span></div>
        
      </div>
      <div class="d-flex align-items-center"
      style="width:415px!important;margin-top:30px;margin-bottom:38px;">

        <b-slider
          v-model="form.kiosk_setting.kiosk_brightness"
          :min="0"
          :max="100"
          :tooltip-always="false"
          :indicator="false"
          size="is-medium"
          :rounded="true"
        ></b-slider>
      </div>
    </div>
    <!-- volume  -->

    <div v-if="getPackageType == 'Cloud'"
    style="width:415px;">
      <div class="d-flex justify-content-between align-items-center"
      style="width:415px;align-items:center;"
>
        <h5 class="slider-header">Volume</h5>
        <div class="average-con"><span> {{ form.kiosk_setting.kiosk_volume }} % </span></div>
        
      </div>
      <div class="d-flex align-items-center" variant="primary"
      style="width:415px!important;margin-top:30px;margin-bottom:38px;">

        <b-slider
          v-model="form.kiosk_setting.kiosk_volume"
          :min="0"
          :max="100"
          :tooltip-always="false"
          :indicator="false"
          size="is-medium"
          :rounded="true"
        ></b-slider>
      </div>
    </div>

    <!-- rfid counter  -->

    <div v-if="getPackageType == 'Cloud'"
    style="width:415px;">
      <div class="d-flex justify-content-between align-items-center"
      style="width:415px;align-items:center;"
>
        <h5 class="slider-header">RFID Counter (seconds)</h5>
        <div class="average-con">
        <span> {{ form.kiosk_setting.rfid_counter }} sec </span>
      </div>
      </div>
      <div class="d-flex align-items-center" variant="primary"
      style="width:415px!important;margin-top:30px;margin-bottom:38px;">

        <b-slider
          v-model="form.kiosk_setting.rfid_counter"
          :min="0"
          :max="10"
          :tooltip-always="false"
          :indicator="false"
          size="is-medium"
          :rounded="true"
        ></b-slider>
      </div>
    </div>
  </div>
    <!-- custom_smtp_server  -->
    
      <div class="actionsline-inside" style="margin-left:36px;"></div>
      <div class="smpt-con">
    <b-form-group
      v-if="getPackageType == 'Cloud'"
      
      label-cols-sm="12"
      label-cols-lg="12"
      id="rfid_counter:"
      label="Custom Smtp Server"
      label-for="custom_smtp_server"
    >
      <b-form-checkbox
        size="md"
        class="switch-gray radio-updateArea "
        id="custom_smtp_server"
        switch
        v-model="form.kiosk_setting.custom_smtp_server"
      ></b-form-checkbox>
    </b-form-group>
    <!-- <div class="actionsline-inside"></div> -->
  
    <!-- smtp settings  -->
    <div
      class="smtp_settings"
      v-if="form.kiosk_setting.custom_smtp_server && getPackageType == 'Cloud'"
    >
      <!-- server address  -->
      <b-form-group>
        <b-form-input
          id="smtp_address"
          style="margin-top:43px;"
          v-model="form.kiosk_setting.smtp_address"
          type="text"
          placeholder="Server Address"
          :class="{
            'is-invalid':
              submitted && $v.form.kiosk_setting.smtp_address.$error,
          }"
        ></b-form-input>
        <div
          v-if="submitted && !$v.form.kiosk_setting.smtp_address.required"
          class="invalid-feedback"
        >
          Smtp address is required.
        </div>
      </b-form-group>
      <!-- port  -->
      <b-form-group>
        <b-form-input
          id="smtp_port"
          v-model="form.kiosk_setting.smtp_port"
          type="text"
          placeholder="Port"
          :class="{
            'is-invalid': submitted && $v.form.kiosk_setting.smtp_port.$error,
          }"
        ></b-form-input>
        <div
          v-if="submitted && !$v.form.kiosk_setting.smtp_port.required"
          class="invalid-feedback"
        >
          Smtp port is required.
        </div>
      </b-form-group>
      <!-- user name  -->
      <b-form-group>
        <b-form-input
          id="smtp_username"
          v-model="form.kiosk_setting.smtp_username"
          type="text"
          placeholder="Username"
          :class="{
            'is-invalid':
              submitted && $v.form.kiosk_setting.smtp_username.$error,
          }"
        ></b-form-input>
        <div
          v-if="submitted && !$v.form.kiosk_setting.smtp_username.required"
          class="invalid-feedback"
        >
          User Name is required.
        </div>
      </b-form-group>
      <!-- smtp password  -->
      <b-form-group autocomplete="off">
        <b-form-input
          autocomplete="new-password"
          id="smtp_password"
          v-model="form.kiosk_setting.smtp_password"
          type="password"
          placeholder="Password"
          :class="{
            'is-invalid':
              submitted && $v.form.kiosk_setting.smtp_password.$error,
          }"
        ></b-form-input>
        <div
          v-if="submitted && !$v.form.kiosk_setting.smtp_password.required"
          class="invalid-feedback"
        >
          Smtp password is required.
        </div>
      </b-form-group>

      <div class="d-flex  ">
        <!-- smtp_tls  -->
        <div class="d-flex flex-column"
        style="margin-right:30px;">
          <!-- smtp_tls  -->
          <b-form-group
          class="pt-4"
            
            id="rfid_counter:"
            label="Enable TLS"
            label-for="smtp_tls"
          />
          <b-form-checkbox
          class="switch-gray radio-updateArea pb-5"
            size="md"
            id="smtp_tls"
            switch
            v-model="form.kiosk_setting.smtp_tls"
          ></b-form-checkbox>
        </div>
        <div class="vertical-line"
        style="width:1px;background:#707070;height:34px;margin-top:40px;opacity: 0.15;"
        ></div>
        <div class="d-flex flex-column"
        style="margin-left:30px;"
        >
          <!-- smtp_ssl  -->
          <b-form-group
          class="pt-4"
            
            id="rfid_counter:"
            label="Enable ssl"
            label-for="smtp_ssl"
          />
          <b-form-checkbox
          class="switch-gray radio-updateArea pb-5"
            size="md"
            id="smtp_ssl"
            switch
            v-model="form.kiosk_setting.smtp_ssl"
          ></b-form-checkbox>
        </div>
      </div>
    </div>
    <div class="actionsline-inside"></div>
  </div>
    <!-- password setting  -->
    <div class="paswordsettingd-con" style="width:415px!important">
    <b-form-group v-if="getPackageType == 'Cloud'">
      <Collapsible
        class="Collapsible"
        openLabel="Close Builder Settings"
        closedLabel="Open Builder Settings"
        :isOpen="false"
      >
        <div slot="trigger">
          <div class="customTrigger d-flex align-items-center">
            <h4 @click ="isPasswordSettingsOpened = !isPasswordSettingsOpened"
             class=" mb-0 d-flex align-items-center"
             :class="{'openedPassword':isPasswordSettingsOpened ,'closedPassword':!isPasswordSettingsOpened}">
              Password Settings
            </h4>
            <svg style="margin-top:5px;" v-if="!isPasswordSettingsOpened" width="9" height="5" viewBox="0 0 9 5" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M3.67656 4.64C3.76718 4.74474 3.87934 4.82877 4.00544 4.88637C4.13154 4.94396 4.26863 4.97377 4.40732 4.97377C4.54601 4.97377 4.68306 4.94396 4.80916 4.88637C4.93526 4.82877 5.04746 4.74474 5.13808 4.64L8.59337 0.809998C8.99434 0.362998 8.83696 0 8.23451 0L0.580093 0C-0.0213532 0 -0.179705 0.365998 0.221259 0.809998L3.67656 4.64Z" fill="#787878"/>
</svg>
<svg style="margin-top:5px;" v-else width="9" height="5" viewBox="0 0 9 5" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M5.13594 0.336563C5.04532 0.231826 4.93316 0.147792 4.80706 0.0901951C4.68096 0.0325984 4.54387 0.00279273 4.40518 0.00279274C4.26649 0.00279276 4.12944 0.0325984 4.00334 0.0901951C3.87724 0.147792 3.76504 0.231826 3.67442 0.336564L0.219126 4.16657C-0.181838 4.61357 -0.0244579 4.97656 0.57799 4.97656L8.23241 4.97656C8.83385 4.97656 8.99221 4.61056 8.59124 4.16656L5.13594 0.336563Z" fill="#103F5E"/>
</svg>
          </div>
        </div>
        <div class="content mt-4 py-1">
          <!-- current password  -->
          <b-form-group v-if="getPackageType == 'Cloud'">
            <b-input-group>
              <b-form-input
                autocomplete="new-password"
                v-model="current_kiosk_password"
                type="password"
                id="kiosk_password"
                name="kiosk_password"
                placeholder="Current Password"
              />
            </b-input-group>
          </b-form-group>
          <!-- new password  -->
          <b-form-group v-if="getPackageType == 'Cloud'">
            <b-form-input
              autocomplete="new-password"
              v-model="form.kiosk_setting.kiosk_password"
              :state="
                $v.form.kiosk_setting.kiosk_password.$dirty
                  ? !$v.form.kiosk_setting.kiosk_password.$error
                  : null
              "
              :class="{
                'is-invalid': $v.form.kiosk_setting.kiosk_password.$error,
              }"
              type="password"
              id="new_kiosk_password"
              name="new_kiosk_password"
              placeholder="New Password"
            />
            <div
              v-if="$v.form.kiosk_setting.kiosk_password.$error"
              class="invalid-feedback"
            >
              <span v-if="!$v.form.kiosk_setting.kiosk_password.minLength"
                >Password must be at least 6 characters.</span
              >
            </div>
          </b-form-group>
          <!-- confirm new password  -->
          <b-form-group v-if="getPackageType == 'Cloud'">
            <b-form-input
            class="mb-4"
              autocomplete="new-password"
              v-model="form.kiosk_setting.confirm_kiosk_password"
              :class="{
                'is-invalid':
                  $v.form.kiosk_setting.confirm_kiosk_password.$error,
              }"
              :state="
                $v.form.kiosk_setting.confirm_kiosk_password.$dirty
                  ? !$v.form.kiosk_setting.confirm_kiosk_password.$error
                  : null
              "
              type="password"
              id="confirm_kiosk_password"
              name="confirm_kiosk_password"
              placeholder="Confirm New Password"
            />
            <div
              v-if="$v.form.kiosk_setting.confirm_kiosk_password.$error"
              class="invalid-feedback"
            >
              <span
                v-if="
                  !$v.form.kiosk_setting.confirm_kiosk_password.sameAsPassword
                "
              >
                Password and confirmation password do not match
              </span>
            </div>
          </b-form-group>
        </div>
      </Collapsible>
    </b-form-group>
  </div>
  
    <div class="actionsline-inside" style="margin-left:36px;margin-bottom:20px"></div>
    <div class="actions-btns">
      <button
        :disabled="getLoading"
        class="submit-btn btn btn-primary add-submit"
        size="md"
        @click="onSubmit"
      >
        <i
          v-if="getLoading"
          class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
        ></i>
        {{ siteInfoLength > 0 ? "Save" : "Submit" }}
      </button>
      <button
        class="btn btn-outline-danger cancel-reject"
        @click="$bvModal.hide(modal_id)"
      >
        Cancel
      </button>
      
    </div>
  </div>
</template>
<style lang="scss" >
// .kiosk-form-wrapper {
//   .Collapsible {
//     border-top: 1px solid #ccc;
//     border-bottom: 1px solid #ccc;
//     .collapse-trigger {
//       background-color: #f9f9f9;
//       padding-top: 5px;
//       padding-bottom: 5px;
//       // padding-left: 15px;
//       color: #74788d;
//       font-size: 1rem;
//       // border: 1px solid #ccc;
//       cursor: pointer;
//       &:hover {
//         background-color: #103f5e;
//         color: #fff;
//       }
//       .menu-icon {
//         font-size: 1.5rem;
//       }
//     }
//   }
// }
div[id*="kioskSetting_"]{
div[class*="modal-content"]{
 width: 579px;
  div[class*="modal-body"]{
    // padding: 0px!important;
//     .kiosk-form-wrapper {
//       // padding: 41px 0px 0px 46px;
//       .b-slider-track,
// .b-slider-fill {
//   width:415px;
//   background-color:#0A293D!important;
// }
// .login-mode{
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 400;
// font-size: 16px;
// line-height: 17px;
// /* identical to box height, or 106% */

// letter-spacing: 0.25px;


// color: rgba(96, 96, 96, 0.87);

// opacity: 0.8;
// label.custom-control-label {
//   padding-left: 20px;
// }
// .custom-control-input:checked ~ label.custom-control-label{
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// /* identical to box height, or 106% */

// letter-spacing: 0.25px;

// /* Main Button */

// color: #103F5E;

// }

// }
//       // background: red!important;
//       h4.allareakiosk-header {
//     font-family: 'Lato';
//     font-style: normal;
//     font-weight: 700;
//     font-size: 17px;
//     line-height: 20px;
//     color: #000000;
//     margin: 0px auto 54px 0px;

// }
// .switchs-wrapper {
//     margin-right: 82px;
//     margin-left: 16px;
//     .switch-gray.radio-updateArea .custom-control-label::after{
//   top:14px!important;
// }
// .line-betwen{
//   height: 34px;
//   width: 1px;
//   opacity: 0.15;
//   background:  #707070;
//   margin-right: 10px;
//     margin-left: 10px;
// }
// .first-one, .second-one , .third-one , .last-one {
//   font-style: normal;
//     font-weight: 700!important;
//     font-size: 16px!important;
//     line-height: 17px!important;
//     letter-spacing: 0.25px;
//     color: #787878;
//     & label{
//       font-weight: 700!important;
//     }

// }
// .first-one , .third-one{
//   width:85px
// }
// .first-one{
//   margin-right: 10px;
// }
// .third-one{
//   margin-left: 10px;
// }
// .last-one{
//   margin-top:45px!important;
// }
//  .second-one{
// width: 125px;
// margin-right: 10px;
//     margin-left: 10px;
// }

// }

// .multi-inputs {
//   .actionsline-inside {
//     background: #707070;
//     height: 1px;
//     opacity: 0.15;
//     margin-top: 37px;
//     margin-bottom: 40px;
//     margin-right: 25px!important;
// }
//  // padding:0px 36px;
// //  padding-right:81px!important;
// //  margin-left:41px!important;
//  input#name {
//     height: 55px;
//     width:415px;
//     background: #F2F2F2;
// border-radius: 4px;
// border: none;
// outline: none;
// font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// position: relative;
// letter-spacing: 0.25px;
// color: rgba(0, 0, 0, 0.87);
// // opacity: 0.8;
// padding-left:20px;
// transition: .6s!important;
// &::placeholder{
  
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 400;
// font-size: 16px;
// line-height: 17px;
// letter-spacing: 0.25px;

// color: rgba(96, 96, 96, 0.87);
// // opacity: 0!important;
// opacity: 0.8;
// }
// &:focus::placeholder{
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 700!important;
// font-size: 12px!important;
// line-height: 17px!important;
// letter-spacing: 0.25px;
// z-index: 99999;
// color: #103F5E!important;
// transform: translate(0px,-19px);
// opacity: 0.8;
// }

// }
//  .multiselect {
//   width:415px
// }
// .multiselect__tags{
//       height:55px!important;
//       background: #f2f2f2!important;
//       border-radius: 4px!important;
//           border: none!important;
//           display: flex;
//       align-items: center;
//       .multiselect__single{
//         background: #f2f2f2!important;
//         font-family: 'Lato';
//         font-style: normal;
//         font-weight: 700!important;
//         font-size: 16px!important;
//         line-height: 17px!important;
//         width: 300px!important;
//         letter-spacing: 0.25px;
//         /* Input text */
//         color: rgba(0, 0, 0, 0.87)!important;
//         opacity: 0.8;
//       }
//       .multiselect__placeholder {
//         font-family: 'Lato';
// font-style: normal;
// font-weight: 700!important;
// font-size: 16px!important;
// line-height: 17px!important;
// padding-left:10px;

// letter-spacing: 0.25px;

// color: #787878!important;
//       }
//     }
//     input#area,input#journey,input#site,input#date,input#timezone{
//   background: #f2f2f2!important;
//   &::placeholder{
//     font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// /* identical to box height, or 106% */

// letter-spacing: 0.25px;

// color: rgba(0, 0, 0, 0.87);

// opacity: 0.8;
//   }
// }

// }
// h5.slider-header {
//     font-family: 'Lato';
//     font-style: normal;
//     font-weight: 700;
//     font-size: 16px;
//     line-height: 17px;
//     letter-spacing: 0.25px;
//     color: #787878;
// }
// .average-con {
//     height: 44px;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     background: #F2F2F2;
//     border-radius: 7px;
//     width: 89px;
//     span {
//     font-family: 'Lato';
//     font-style: normal;
//     font-weight: 700;
//     font-size: 20px;
//     line-height: 46px;
//     display: flex;
//     align-items: center;
//     letter-spacing: 0.25px;
//     color: rgba(96, 96, 96, 0.87);
//     opacity: 0.8;
// }
// }

//   .actionsline-inside {
//     background: #707070;
//     height: 1px;
//     opacity: 0.15;
//     margin-top: 37px;
//     margin-bottom: 40px;
//     margin-right: 25px!important;
// }

// label#rfid_counter\:__BV_label_ {
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// /* identical to box height, or 106% */

// letter-spacing: 0.25px;

// color: #787878;
// }
// input#smtp_address,input#smtp_port,input#smtp_username,input#smtp_password,input#kiosk_password,input#new_kiosk_password,input#confirm_kiosk_password {
//     height: 55px;
//     width:415px!important;
//     background: #F2F2F2;
// border-radius: 4px;
// border: none;
// outline: none;
// font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// position: relative;
// letter-spacing: 0.25px;
// color: rgba(0, 0, 0, 0.87);
// // opacity: 0.8;
// padding-left:20px;
// transition: .6s!important;
// &::placeholder{
  
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 400;
// font-size: 16px;
// line-height: 17px;
// letter-spacing: 0.25px;

// color: rgba(96, 96, 96, 0.87);
// // opacity: 0!important;
// opacity: 0.8;
// }
// &:focus::placeholder{
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 700!important;
// font-size: 12px!important;
// line-height: 17px!important;
// letter-spacing: 0.25px;
// z-index: 99999;
// color: #103F5E!important;
// transform: translate(0px,-19px);
// opacity: 0.8;
// }

// }
// .openedPassword{
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// margin-right: 16px;

// letter-spacing: 0.25px;

// /* Main Button */

// color: #103F5E;
// }
// .closedPassword{
//   font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// margin-right: 16px;
// margin-bottom:60px;
// letter-spacing: 0.25px;

// color: #787878;
// }
// .actions-btns {
//     margin-right: 36px;
//     // background: red;
//     margin-bottom: 21px;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     .submit-btn{
//       font-family: "Lato";
//     font-style: normal;
//     font-weight: 400!important;
//     font-size: 16px!important;
//     line-height: 19px!important;
//     text-align: center;
//     color: #FFFFFF!important;
//     margin-right: 15px!important;
//     width: 111px!important;
//     height: 33px!important;
//     border-radius: 16px!important;
//     display: flex;
//     align-items: center;
//     justify-content: center;
// }
// .cancel-reject {
//   margin-left:15px;
//     width: 111px!important;
//     height: 33px!important;
//     border-radius: 16px!important;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     font-family: 'Lato';
//     font-style: normal;
//     font-weight: 400!important;
//     font-size: 16px!important;
//     line-height: 19px!important;
//     text-align: center;
    
// }
// }
// .temp-type,.tweigand-output{
//   font-family: 'Lato';
//     font-style: normal;
//     font-weight: 700;
//     font-size: 16px;
//     line-height: 17px;
//     letter-spacing: 0.25px;
//     color: #787878;
//     margin-top: 10px;
//     & label{
//       font-weight: 700;
//       margin-bottom: 30px;
//     }
// }
// label#robot__BV_label_ {
//     font-family: 'Lato';
//     font-style: normal;
//     font-weight: 700;
//     font-size: 16px;
//     line-height: 17px;
//     letter-spacing: 0.25px;
//     color: #787878;
//     margin-top: 10px;
// }
// input.mx-input {
//         height: 55px !important;
//         background: #f2f2f2 !important;
//         border-radius: 4px;
//         border: none !important;
//       }
// div#robot-time {
//         width: 183px !important;
//         font-family: "Lato";
//         font-style: normal;
//         font-weight: 700 !important;
//         font-size: 16px !important;
//         line-height: 17px !important;
//         /* identical to box height, or 106% */

//         letter-spacing: 0.25px;

//         color: rgba(0, 0, 0, 0.87);

//         opacity: 0.8;
//         ::placeholder {
//           font-family: "Lato";
//           font-style: normal;
//           font-weight: 700;
//           font-size: 16px;
//           line-height: 17px;

//           letter-spacing: 0.25px;

//           color: #787878;
//         }
//       }
// }
.smpt-con{
  margin-left: 36px;
}
.smtp_settings{
  // margin-left: 36px;
}
.temp-radios{
      margin-left: 36px;
    }
    .temp-offset{
      margin-left: 36px;
    }
.kiosk-form-wrapper {
      // padding: 41px 0px 0px 46px;
      .b-slider-track,
.b-slider-fill {
  width:415px;
  background-color:#0A293D!important;
}
.b-slider.is-medium .b-slider-thumb::after{
  content: "||";
    /* color: red; */
     opacity: 0.2; 
    color: #000000;
    position: absolute;
    top: 10%;
    left: 33%;
    font-size: 10px;
}
.login-mode{
  font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 17px;
/* identical to box height, or 106% */

letter-spacing: 0.25px;


color: rgba(96, 96, 96, 0.87);

opacity: 0.8;
label.custom-control-label {
  padding-left: 20px;
}
.custom-control-input:checked ~ label.custom-control-label{
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
/* identical to box height, or 106% */

letter-spacing: 0.25px;

/* Main Button */

color: #103F5E;

}

}
      // background: red!important;
      h4.allareakiosk-header {
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 17px;
    line-height: 20px;
    color: #000000;
    margin: 0px auto 54px 0px;

}
.switchs-wrapper {
    // margin-right: 82px;
    margin-left: 36px;
    .switch-gray.radio-updateArea .custom-control-label::after{
  top:14px!important;
}
.line-betwen{
  height: 34px;
  width: 1px;
  opacity: 0.15;
  background:  #707070;
  margin-right: 30px;
    margin-left: 30px;
}
.first-one, .second-one , .third-one , .last-one {
  
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700!important;
    font-size: 16px!important;
    line-height: 17px!important;
    letter-spacing: 0.25px;
    color: #787878;
    & label{
      font-weight: 700!important;
    }

}
// .first-one , .third-one{
//   width:85px
// }
// .first-one{
//   margin-right: 10px;
// }
// .third-one{
//   margin-left: 10px;
// }
//  .second-one{
// width: 125px;
// margin-right: 10px;
//     margin-left: 10px;
// }
.last-one{
  margin-top:45px!important;
}
}
.paswordsettingd-con{
  margin-left:36px;
}
.multi-inputs {
  margin-left: 36px;
  .actionsline-inside {
    background: #707070;
    height: 1px;
    opacity: 0.15;
    margin-top: 37px;
    margin-left: 0px;
    margin-bottom: 40px;
    width: 415px;
    // margin-right: 25px!important;
}
 // padding:0px 36px;
//  padding-right:81px!important;
//  margin-left:41px!important;
 input#name {
  
    height: 55px;
    width:415px;
    background: #F2F2F2;
border-radius: 4px;
border: none;
outline: none;
font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
position: relative;
letter-spacing: 0.25px;
color: rgba(0, 0, 0, 0.87);
// opacity: 0.8;
padding-left:20px;
transition: .6s!important;
&::placeholder{
  
  font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 17px;
letter-spacing: 0.25px;

color: rgba(96, 96, 96, 0.87);
// opacity: 0!important;
opacity: 0.8;
}
&:focus::placeholder{
  font-family: 'Lato';
font-style: normal;
font-weight: 700!important;
font-size: 12px!important;
line-height: 17px!important;
letter-spacing: 0.25px;
z-index: 99999;
color: #103F5E!important;
transform: translate(0px,-19px);
opacity: 0.8;
}

}
 .multiselect {
  width:415px
  
}
.multiselect__tags{
  
      height:55px!important;
      background: #f2f2f2!important;
      border-radius: 4px!important;
          border: none!important;
          display: flex;
      align-items: center;
      .multiselect__single{
        background: #f2f2f2!important;
        font-family: 'Lato';
        font-style: normal;
        font-weight: 700!important;
        font-size: 16px!important;
        line-height: 17px!important;
        width: 300px!important;
        letter-spacing: 0.25px;
        /* Input text */
        color: rgba(0, 0, 0, 0.87)!important;
        opacity: 0.8;
      }
      .multiselect__placeholder {
        font-family: 'Lato';
font-style: normal;
font-weight: 700!important;
font-size: 16px!important;
line-height: 17px!important;
padding-left:10px;

letter-spacing: 0.25px;

color: #787878!important;
      }
    }
    input#area,input#journey,input#site,input#date,input#timezone{
  background: #f2f2f2!important;
  &::placeholder{
    font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
/* identical to box height, or 106% */

letter-spacing: 0.25px;

color: rgba(0, 0, 0, 0.87);

opacity: 0.8;
  }
}

}
h5.slider-header {
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;
    letter-spacing: 0.25px;
    color: #787878;
}
.average-con {
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #F2F2F2;
    border-radius: 7px;
    width: 89px;
    span {
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 20px;
    line-height: 46px;
    display: flex;
    align-items: center;
    letter-spacing: 0.25px;
    color: rgba(96, 96, 96, 0.87);
    opacity: 0.8;
}
}

  .actionsline-inside {
    background: #707070;
    height: 1px;
    opacity: 0.15;
    margin-top: 37px;
    margin-left: 0px;
    margin-bottom: 40px;
    width: 415px;
}

label#rfid_counter\:__BV_label_ {
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
/* identical to box height, or 106% */

letter-spacing: 0.25px;

color: #787878;
}
input#smtp_address,input#smtp_port,input#smtp_username,input#smtp_password,input#kiosk_password,input#new_kiosk_password,input#confirm_kiosk_password {
    height: 55px;
    width:415px!important;
    background: #F2F2F2;
border-radius: 4px;
border: none;
outline: none;
font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
position: relative;
letter-spacing: 0.25px;
color: rgba(0, 0, 0, 0.87);
// opacity: 0.8;
padding-left:20px;
transition: .6s!important;
&::placeholder{
  
  font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 17px;
letter-spacing: 0.25px;

color: rgba(96, 96, 96, 0.87);
// opacity: 0!important;
opacity: 0.8;
}
&:focus::placeholder{
  font-family: 'Lato';
font-style: normal;
font-weight: 700!important;
font-size: 12px!important;
line-height: 17px!important;
letter-spacing: 0.25px;
z-index: 99999;
color: #103F5E!important;
transform: translate(0px,-19px);
opacity: 0.8;
}

}
.openedPassword{
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
margin-right: 16px;

letter-spacing: 0.25px;

/* Main Button */

color: #103F5E;
}
.closedPassword{
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
margin-right: 16px;
margin-bottom:60px;
letter-spacing: 0.25px;

color: #787878;
}
.actions-btns {
    // margin-right: 36px;
    // background: red;
    // margin-bottom: 21px;
    display: flex;
    align-items: center;
    justify-content: center;
    .submit-btn{
      font-family: "Lato";
    font-style: normal;
    font-weight: 400!important;
    font-size: 16px!important;
    line-height: 19px!important;
    text-align: center;
    color: #FFFFFF!important;
    margin-right: 15px!important;
    width: 111px!important;
    height: 33px!important;
    border-radius: 16px!important;
    display: flex;
    align-items: center;
    justify-content: center;
}
.cancel-reject {
  margin-left:15px;
    width: 111px!important;
    height: 33px!important;
    border-radius: 16px!important;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Lato';
    font-style: normal;
    font-weight: 400!important;
    font-size: 16px!important;
    line-height: 19px!important;
    text-align: center;
    
}
}
.temp-type,.tweigand-output{
  font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;
    letter-spacing: 0.25px;
    color: #787878;
    margin-top: 10px;
    & label{
      font-weight: 700;
      margin-bottom: 30px;
    }
}
label#robot__BV_label_ {
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;
    letter-spacing: 0.25px;
    color: #787878;
    margin-top: 10px;
}
input.mx-input {
        height: 55px !important;
        background: #f2f2f2 !important;
        border-radius: 4px;
        border: none !important;
      }
div#robot-time {
        width: 183px !important;
        font-family: "Lato";
        font-style: normal;
        font-weight: 700 !important;
        font-size: 16px !important;
        line-height: 17px !important;
        /* identical to box height, or 106% */

        letter-spacing: 0.25px;

        color: rgba(0, 0, 0, 0.87);

        opacity: 0.8;
        ::placeholder {
          font-family: "Lato";
          font-style: normal;
          font-weight: 700;
          font-size: 16px;
          line-height: 17px;

          letter-spacing: 0.25px;

          color: #787878;
        }
      }
}

}
}
.mx-input-wrapper input[type=text]{
  padding-left: 45px !important;
  font-size: 20px !important;
}

.clock-icon{
  position:absolute;
  z-index: 1;
  padding: 10px;
  left:70px;

}
.close-icon{
  position:absolute;
  z-index:1;right:15px;
  top:10px;
  color:#F46A6A;
  cursor: pointer;
}
.no-time-width{
  width:140px !important;
}
.with-time-width{
  width:202px !important;
}
.bg-blue{
  color:#103F5E;
  left:10px;
}

.mx-icon-clear ,.mx-icon-calendar{
  display: none !important;
}
}
</style>
