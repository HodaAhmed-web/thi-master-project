<script>
import { mapActions, mapGetters } from "vuex";
import {
  required,
  maxLength
} from "vuelidate/lib/validators";
import { Multiselect } from "vue-multiselect";

export default {
  name: "AddDoor",
  props: ["showSite","parentArea"],
  components: { Multiselect },
  data() {
    return {
      device: "",
      deviceId: null,
      name: null,
      id: null,
      site: null,
      siteOptions: [],
      area: null || this.parentArea,
      inherit: true,
      submitted: false,
      checkMac: false,
    };
  },
  validations: {
    name: { required },
    area: { required },
    id: { required, maxLength: maxLength(25) },
  },
  computed: {
    ...mapGetters("modal", ["getModalInfo", "getModalState"]),
    ...mapGetters("sites", ["getLoading", "getAreas", "getSites"]),
    ...mapGetters("authfack", ["currentEntity"]),
  },
  watch: {
    getModalState(state) {
      state && this.$bvModal.hide("addDoorGeneral_") && this.$bvModal.hide('addDoor_'+this.parentArea.id);
    },
    getSites(sites) {
      // console.log(this.site);
      this.siteOptions = JSON.parse(JSON.stringify(sites));
      // return this.areaOptions;
    },
    site(site) {
      this.$store.dispatch("sites/fetchAreasBySite", site.id);
      console.log(site);
    },
  },
  methods: {
    ...mapActions("sites", ["fetchAreasBySite"]),
    ...mapActions("devices", ["addDevice"]),
    ...mapActions("journey", ["fetchJourneyList"]),
    requestAreas() {
      this.fetchJourneyList();
    },
    async onSubmit() {
      this.submitted = true;
      // stop here if form is invalid
      this.$v.$touch();
      if (this.$v.$invalid || (!this.inherit && !this.journey_id)) {
        return;
      } else {
        await this.addDevice({
          params: {
            name: this.name,
            id: this.id,
            area_id: this.area && this.area.id,
            entity_id: this.currentEntity.id,
            type: 'door'
          },
        }).then(async () => {
          await this.$store.dispatch("sites/fetchSitesWithAreasAndKiosks");
        });
      }
      // setTimeout(async () => {
      //   await this.$store.dispatch("sites/fetchSitesWithAreasAndKiosks");
      // }, 500);
    },
  },
  beforeMount() {
    // this.fetchAreasBySite(this.$route.params.id);
    this.$store.dispatch("sites/fetchEntitySites");
  },
};
</script>

<template>
  <div class="kiosk-form-wrapper">
    <h4 class="allareakiosk-header">Add Door</h4>
    <div class="form-groups multi-inputs">
      <!-- site -->
      <b-form-group v-if="showSite">
        <multiselect
          id="site"
          v-model="site"
          :options="siteOptions"
          placeholder="Site"
          :show-labels="false"
          label="name"
          :allowEmpty="true"
        />
      </b-form-group>

      <!-- area  -->
      <b-form-group>
        <multiselect
          id="area"
          v-model="area"
          :options="getAreas"
          placeholder="Area"
          :show-labels="false"
          label="name"
          :allowEmpty="true"
          :disabled="!showSite"
          :class="{ 'invalid-input': submitted && !$v.area.required }
          "
        />
        <div v-if="submitted && !$v.area.required" class="invalid-feedback">
          Area is required.
        </div>
      </b-form-group>

      <!-- name   -->
      <b-form-group>
        <b-form-input
        label-cols-sm="12"
       
        label-cols-lg="12"
          id="name"
          v-model="name"
          type="text"
          placeholder="Enter Name"
          :class="{
            'is-invalid': submitted && $v.name.$error,
          }"
        ></b-form-input>
        <div v-if="submitted && !$v.name.required" class="invalid-feedback">
          Name is required.
        </div>
      </b-form-group>

      <!-- id   -->
      <b-form-group>
        <b-form-input label-cols-sm="12" label-cols-lg="12" id="name" v-model="id" type="text" placeholder="Enter ID"
          :class="{
                  'is-invalid': submitted && $v.name.$error,
                }"></b-form-input>
        <div v-if="submitted && !$v.name.required" class="invalid-feedback">
          ID is required.
        </div>
      </b-form-group>
      
    </div>
    <div class="actionsline-inside"></div>
    <!-- action btns  -->
    <div class="actions-btns">
      
      <button
        class="submit-btn btn btn-primary add-submit"
        size="md"
        @click="onSubmit"
        :disabled="getLoading"
      >
        <i
          v-if="getLoading"
          class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
        ></i>
        Submit
      </button>
      <button
        class="btn btn-outline-danger cancel-reject"
        @click="$bvModal.hide('addDoorGeneral_'),$bvModal.hide('addDoor_'+parentArea.id)"
      >
        Cancel
      </button>
    </div>
  </div>
</template>
<style lang="scss" scoped>
// .kiosk-form-wrapper {
//   // width:auto;
//   // overflow-y:scroll!important ;
//   .header {
//     background-color: #f8f8fb;
//     margin-bottom: 1%;
//   }
//   .form-groups {
//     padding-bottom: 1%;
//   }
//   .modal-title {
//     text-align: center;
//     font-size: 19px;
//     font-weight: 700;
//   }
//   .input-label {
//     width: 400px;
//   }
//   .setting-icon {
//     color: rgb(66, 101, 143);
//     font-size: 1.3rem;
//   }
// }
</style>
<style lang="scss">
div#addDoorGeneral_ {
    // background: red;
    
    div#addDoorGeneral____BV_modal_content_ {
    // background: yellow;
    // width: 597px!important;
    position: absolute;
  // float: left;
  // left: 50%;
  // top: 50%;
  // transform: translate(-50%, 5%);
    div#addDoorGeneral____BV_modal_body_ {
     padding:0px!important;
      .kiosk-form-wrapper{
        padding: 41px 0px 0px 46px;

        h4.allareakiosk-header {
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 17px;
    line-height: 20px;
    color: #000000;
    margin: 0px auto 51px 0px;

}
.invalid-input {
  .multiselect__tags {
    border-color: #f46a6a !important;
  }
  input.mx-input {
    border-color: #f46a6a !important;
  }
}
.sities-con{
  padding:0px 36px;
  input#site {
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
}
.multi-inputs {
  padding:0px 36px;
  
  .lamasaserial-sepline{
    background: #707070;
    opacity: 0.15;
    margin-bottom:15px;
    height: 1px;
  }
  input#site {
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
  input#name,input#android_serial,input#mac_address,input#lamasatech_serial,input.mx-input,input#partner_name {
    height: 55px!important;
    background: #F2F2F2!important;
border-radius: 4px!important;
// margin-right: 16px;
border: none!important;
outline: none!important;
font-family: 'Lato'!important;
font-style: normal!important;
font-weight: 700!important;
font-size: 16px!important;
line-height: 17px!important;
position: relative;
letter-spacing: 0.25px!important;
color: rgba(0, 0, 0, 0.87);
// opacity: 0.8;
padding-left:20px;
transition: .6s!important;
&::placeholder{
  
  font-family: 'Lato';
font-style: normal;
font-weight: 400!important;
font-size: 16px!important;
line-height: 17px!important;
letter-spacing: 0.25px!important;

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
textarea.form-control {
  background: #f2f2f2 !important;
  border-radius: 4px;
  border: none !important;
 height:105px;
}
textarea::placeholder {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 17px;
  padding-left: 5px;
  // padding-top: 15px;
  letter-spacing: 0.25px;

  color: rgba(96, 96, 96, 0.87);

  opacity: 0.8;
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
    input#area,input#journey,input#purchased_device {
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
label#purchasedfrom__BV_label_ {
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
letter-spacing: 0.25px;
margin-bottom: 27px;
color: #787878;
}
label.custom-control-label {
    padding-left: 20px !important;
    padding-right:40px!important;
    font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 17px;
letter-spacing: 0.25px;
color: rgba(96, 96, 96, 0.87);
opacity: 0.8;
}
.custom-activeRadio .custom-radio .custom-control-input:checked ~ .custom-control-label  {
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
/* identical to box height, or 106% */

letter-spacing: 0.25px;

/* Main Button */

color: #103F5E;

opacity: 0.8;
}

label#autoSignOut__BV_label_ {
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
margin-bottom: 14px;
/* identical to box height, or 106% */

letter-spacing: 0.25px;

color: #787878;
}
.users-notification{
  font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 188.5%;
// padding-left:19px;
color: #787878;
.custom-checkbox .custom-control-label::before {
    border: 3px solid #000000 !important;
    border-radius: 3px !important;
    height: 17px !important;
    width: 17px !important;
    background-size: cover !important;
    // margin-top: 7px;
    margin-right: 20px!important;
}
.custom-control-input:checked ~ .custom-control-label::before{
  background: #757575;
  border-color:#757575;
}
.custom-checkbox .custom-control-input:checked ~ .custom-control-label::after {
  // top:9px;
}

}
}
.actionsline-inside {
    background: #707070;
    height: 1px;
    opacity: 0.15;
    margin-top: 43px;
    margin-bottom: 20px;
    margin-right: 36px!important;
}
.actions-btns {
    margin-right: 36px;
    // background: red;
    margin-bottom: 21px;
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

      }
}
}
}
.invalid-input {
  .multiselect__tags {
    border-color: #f46a6a !important;
  }
  input.mx-input {
    border-color: #f46a6a !important;
  }
}
div[id*="addDoor"]{
div[class*="modal-body"]{
  padding:0px!important;
      .kiosk-form-wrapper{
        padding: 41px 0px 0px 46px;

        h4.allareakiosk-header {
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 17px;
    line-height: 20px;
    color: #000000;
    margin: 0px auto 51px 0px;

}
.invalid-input {
  .multiselect__tags {
    border-color: #f46a6a !important;
  }
  input.mx-input {
    border-color: #f46a6a !important;
  }
}
.sities-con{
  padding:0px 36px;
  input#site {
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
}
.multi-inputs {
  padding:0px 36px;
  .lamasaserial-sepline{
    background: #707070;
    opacity: 0.15;
    margin-bottom:15px;
    height: 1px;
  }
  input#site {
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
  input#name,input#android_serial,input#mac_address,input#lamasatech_serial,input.mx-input,input#partner_name {
    height: 55px!important;
    background: #F2F2F2!important;
border-radius: 4px!important;
// margin-right: 16px;
border: none!important;
outline: none!important;
font-family: 'Lato'!important;
font-style: normal!important;
font-weight: 700!important;
font-size: 16px!important;
line-height: 17px!important;
position: relative;
letter-spacing: 0.25px!important;
color: rgba(0, 0, 0, 0.87);
// opacity: 0.8;
padding-left:20px;
transition: .6s!important;
&::placeholder{
  
  font-family: 'Lato';
font-style: normal;
font-weight: 400!important;
font-size: 16px!important;
line-height: 17px!important;
letter-spacing: 0.25px!important;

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
textarea.form-control {
  background: #f2f2f2 !important;
  border-radius: 4px;
  border: none !important;
 height:105px;
}
textarea::placeholder {
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 17px;
  padding-left: 5px;
  // padding-top: 15px;
  letter-spacing: 0.25px;

  color: rgba(96, 96, 96, 0.87);

  opacity: 0.8;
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
    input#area,input#journey,input#purchased_device {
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
label#purchasedfrom__BV_label_ {
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
margin-bottom: 27px;
letter-spacing: 0.25px;
color: #787878;
}
label.custom-control-label {
    padding-left: 20px !important;
    padding-right:40px!important;
    font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 17px;
letter-spacing: 0.25px;
color: rgba(96, 96, 96, 0.87);
opacity: 0.8;
}
.custom-activeRadio .custom-radio .custom-control-input:checked ~ .custom-control-label  {
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
/* identical to box height, or 106% */

letter-spacing: 0.25px;

/* Main Button */

color: #103F5E;

opacity: 0.8;
}

label#autoSignOut__BV_label_ {
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
margin-bottom: 14px;
/* identical to box height, or 106% */

letter-spacing: 0.25px;

color: #787878;
}
.users-notification{
  font-family: 'Lato';
font-style: normal;
font-weight: 400;
font-size: 16px;
line-height: 188.5%;
// padding-left:19px;
color: #787878;
.custom-checkbox .custom-control-label::before {
    border: 3px solid #000000 !important;
    border-radius: 3px !important;
    height: 17px !important;
    width: 17px !important;
    background-size: cover !important;
    // margin-top: 7px;
    margin-right: 20px!important;
}
.custom-control-input:checked ~ .custom-control-label::before{
  background: #757575;
  border-color:#757575;
}
.custom-checkbox .custom-control-input:checked ~ .custom-control-label::after {
  // top:9px;
}

}
}
.actionsline-inside {
    background: #707070;
    height: 1px;
    opacity: 0.15;
    margin-top: 43px;
    margin-bottom: 20px;
    margin-right: 36px!important;
}
.actions-btns {
    margin-right: 36px;
    // background: red;
    margin-bottom: 21px;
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

      }
}
}
</style>
