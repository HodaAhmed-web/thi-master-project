<script>
import AddKiosk from "@/components/sites/AddKioskForTreeList";
import AddDoor from "@/components/sites/AddDoorForTreeList";
import { mapGetters } from "vuex";
import {
  required,
} from "vuelidate/lib/validators";
import { Multiselect } from "vue-multiselect";

export default {
  name: "AddDevice",
  props: ["showSite","parentArea"],
  components: { Multiselect, AddKiosk, AddDoor },
  data() {
    return {
      value: null,
      options: ['Kiosk', 'Door'],
      getLoading: false
    };
  },
  validations: {
    value: { required },
  },
  computed: {
    ...mapGetters("modal", ["getModalInfo", "getModalState"]),
    ...mapGetters("authfack", ["currentEntity"]),
  },
  watch: {
    getModalState(state) {
      state && this.$bvModal.hide("addDeviceGeneral_") && this.$bvModal.hide('addDevice_'+this.parentArea.id);
    },
  },
  methods: {
    onTypeChange(value) {
      this.value = value
      this.$bvModal.hide("addDeviceGeneral_");
      if (this.value == 'Kiosk') {
        this.$bvModal.show("addKioskGeneral_");
      } else {
        this.$bvModal.show("addDoorGeneral_");
      }
    },
  },
};
</script>

<template>
  <div class="kiosk-form-wrapper">
    <h4 class="allareakiosk-header">Device Type</h4>
    <div class="form-groups multi-inputs">
      <!-- site -->
      <b-form-group>
        <multiselect v-model="value" :options="options" :searchable="false" :close-on-select="true" :show-labels="false"
          placeholder="Choose device type" class="custom-multi-select"  :allow-empty="false" @input="onTypeChange">
        </multiselect>
      </b-form-group>
      
    </div>
    <div class="actionsline-inside"></div>
    <!-- action btns  -->
    <div class="actions-btns">
      
      <button
        class="btn btn-outline-danger cancel-reject"
        @click="$bvModal.hide('addDeviceGeneral_'),$bvModal.hide('addDevice_'+parentArea.id)"
      >
        Cancel
      </button>
    </div>
  
  <b-modal id="addKioskGeneral_" scrollable hide-footer hide-header size="md">
    <AddKiosk :showSite="true" />
  </b-modal>
  <b-modal id="addDoorGeneral_" scrollable hide-footer hide-header size="md">
    <AddDoor :showSite="true" />
  </b-modal>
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
div#addDeviceGeneral_ {
    // background: red;
    
    div#addDeviceGeneral____BV_modal_content_ {
    // background: yellow;
    // width: 597px!important;
    position: absolute;
  // float: left;
  // left: 50%;
  // top: 50%;
  // transform: translate(-50%, 5%);
    div#addDeviceGeneral____BV_modal_body_ {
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
div[id*="addDevice"]{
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
