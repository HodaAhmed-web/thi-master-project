<template>
  <div class="kiosk-form-wrapper">
    <div class="form-groups">
      <div class="form-section">
        <div class="page-headercon ">
          <div class="header-titlename">
        <h4 class="edit-company">Edit Company</h4>
        <svg style="margin-right:33px; float: right;margin-top:-71px;" @click="$bvModal.hide('editEntity')" width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M11 0C4.91333 0 0 4.91333 0 11C0 17.0867 4.91333 22 11 22C17.0867 22 22 17.0867 22 11C22 4.91333 17.0867 0 11 0ZM16.5978 14.7156C17.1111 15.2289 17.1111 16.06 16.5978 16.5733C16.3289 16.8422 16.0111 16.9644 15.6689 16.9644C15.3267 16.9644 14.9844 16.8422 14.74 16.5733L11.0733 12.9067L7.38222 16.5733C7.11333 16.8422 6.79556 16.9644 6.45333 16.9644C6.11111 16.9644 5.76889 16.8422 5.52444 16.5733C5.01111 16.06 5.01111 15.2289 5.52444 14.7156L9.21556 11.0244L5.52444 7.35778C5.01111 6.84444 5.01111 6.01333 5.52444 5.5C6.03778 4.98667 6.86889 4.98667 7.38222 5.5L11.0733 9.19111L14.7644 5.5C15.2778 4.98667 16.1089 4.98667 16.6222 5.5C17.1356 6.01333 17.1356 6.84444 16.6222 7.35778L12.9311 11.0489L16.5978 14.7156Z" fill="#F46A6A"/>
        </svg>
      </div>
     
      </div>
        <div class="text-center">

          <button type="button" @click="pickImage" :class="[ logoError ?  'red-border' : '', 'camera-BG']"
            v-if="!logo.url">
                <b-form-file accept="image/*" id="imagePicker" @change="onFileChange" class="d-none"></b-form-file>
                <span class="d-block"><i class="mdi mdi-camera"></i></span>
          </button>

          <div v-if="logo.url">
              <img :src="logo.url" class="img-company-bg"/>
              <div class="img-bg__cover"></div>
              <b-form-file accept="image/*" id="imagePicker" @change="onFileChange" class="d-none"></b-form-file>
              <span class="d-block">
                <i type="button" @click="pickImage" style="position:absolute; top:105px; left:48%; color:#ffff;opacity:0.65;" class="mdi mdi-camera"></i>
                <button type="button" @click="removeImage()" class="remove-company-logo-btn">Remove</button>
              </span>
          </div>
          
          <p class="text-muted" v-if="!logoError && !logo.url"><b>Note: </b>Logo needs to be at least 200px width, 45px height and 2MB max size.</p>
          <p class="text-dangerr" v-if="logoError && !logo.url" ><b>Note: </b>Couldn’t upload your logo because it needs to be at least 200px width, 45px height and 2MB max size.</p>

        </div>
      </div>
   
      <!-- package  -->
      <b-form-group v-if="userEmail == 'lt_techteam@visipoint.com'" class="form-section" >
        <div>
          <h5 class="Temp-head"> Company Subscription</h5>
        </div>

        <div class="form-radio-wrapper_custom d-flex align-items-center company-radiocloud">
          <b-form-radio class=" standalone-radio" v-model="form.entity.package" name="standalone" value="Standalone">Standalone</b-form-radio>
          <b-form-radio class="cloud-radio" v-model="form.entity.package" name="cloud" value="Cloud">Cloud</b-form-radio>
        </div>

        <div class="form-radio-wrapper__info">
          <p v-if="form.entity.package == 'Standalone'" class="textt-muted" >Note: No updates of the "Expected" visits will be synced to the visitors' VisiPoint Passport (if they have ones).</p>
        </div>
      </b-form-group>

      <!-- <div class="seperator-line"></div> -->

      <!-- phone  -->
      <b-form-group  class="form-section" id="name-group" label-for="phone">
        <div v-if="companyHasPhone" class="current-phone d-flex align-items-center">
          <h5 class="mr-6">Phone</h5>
          <p class="mb-0">{{ form.entity.company_phone }}</p>
          <a @click="updatePhone" class="change-text ml-2">Change</a>
        </div>

        <div v-else class="phone-input-wrapper">

          <VueCountryCode :enabledCountryCode="true" :preferredCountries="['GB']" @onSelect="onSelectCompanyCountryCode"
            label-cols-sm="2" class="phone-input">
          </VueCountryCode>

          <b-form-input id="phone" type="text" placeholder="Enter Phone" v-model="form.entity.company_phone"
            class="phone-input phone-input_custom" label-cols-sm="7"
              :class="{ 'is-invalid': submitted && $v.form.entity.company_phone.$error,}">
          </b-form-input>

          <div v-if="submitted && !$v.form.entity.company_phone.required" class="invalid-feedback">
            <span class="no-wrap">Phone is required.</span>
          </div>

          <div v-if="submitted && !$v.form.entity.company_phone.numeric" class="invalid-feedback">
            <span class="no-wrap"> Phone number should contain only digits.</span>
          </div>
        </div>
      </b-form-group>

      <div class="seperator-line2"></div>

      <!-- Temperature Unit -->
      <b-form-group label-for="temperature" class="form-section">
        <div>
          <h5 class="Temp-head">Temperature Unit</h5>
        </div>
        <div class="form-radio-wrapper_custom d-flex align-items-center company-radioTemp">
          <b-form-radio class="f-radio" v-model="form.entity_setting.temperature_display_unit_for_company" value="f">°F</b-form-radio>
          <b-form-radio class="c-radio" v-model="form.entity_setting.temperature_display_unit_for_company" value="c">°C</b-form-radio>
        </div>
      </b-form-group>
    </div>

    <!-- action btns  -->
    <div class="d-flex justify-content-center align-items-center changes-btn">
      <button class="submit-btn btn btn-primary "  @click="onSubmit" :disabled="getLoading">
        <i v-if="getLoading" class="bx bx-loader bx-spin font-size-16 align-middle  rounded" ></i>
        <span v-else> SAVE CHANGES</span>
      </button>
    </div>

  </div>
</template>

<script>
    import { mapActions, mapGetters } from "vuex";
    import { numeric, required } from "vuelidate/lib/validators";
    import VueCountryCode from "vue-country-code";

    export default {
      name: "EntityForm",
      components: { VueCountryCode },
      props : ['cropImageData'],
      data() {
        return {
          id: null,
          form: {
            entity: {
              company_phone: null,
              package: "Standalone",
            },
            entity_setting: {
              temperature_display_unit_for_company: null,
            },
          },
          submitted: false,
          logoLoaded: false,
          logoUrl: null,
          logo: {
            size:'',
            height:'',
            width:'',
            url: '',
          },
          fileImage:'',
          fileImageChanged: false,
          logoError: false,
          companyCountryCode: '',
          companyHasPhone: true,
        };
      },
      validations: {
        form: {
          entity: {
            company_phone: { required, numeric },
          },
        },
      },
      computed: {
        ...mapGetters("modal", ["getModalInfo", "getModalState"]),
        ...mapGetters("authfack", ["userDetails"]),
        ...mapGetters("entity", [
          "getEntities",
          "getLoading",
          "getIsValidSubdomian",
          // "getCropImageData"
        ]),
        userEmail() {
          return this.userDetails && this.userDetails.email;
        },
      },
      watch: {
        getModalState(state) {
          state && this.$bvModal.hide("editEntity");
        },
        // getCropImageData(data){
        //   this.logoError = false;
        //   this.logo.width = '';
        //   this.logo.height = '';
        //   this.logo.url = '';
        //   // let file = e.target.files[0];
        //   let file = data.croppedFile;
        //   // console.log('file',file)
        //   if(!file || file.type.indexOf('image/') !== 0) return this.logoError = true;
        //   this.logo.size = file.size;
        //   let reader = new FileReader();
        //   reader.readAsDataURL(file);
        //   reader.onload = evt => {
        //     let logo = new Image();
        //     logo.onload = () => {
        //        if( logo.width < 200 || logo.height < 45 || this.logo.size > 2097152 ) {
        //         return this.logoError = true;
        //       }
        //       this.logo.width = logo.width;
        //       this.logo.height = logo.height;
        //       this.logoLoaded = true;
        //       // this.logo.url = URL.createObjectURL(file);
        //       this.logo.url = data.croppedImageURI;

        //     }
        //     logo.src = evt.target.result;
        //     this.fileImageChanged = true;
        //     this.fileImage = file;
        //     // console.log('this.form',this.form);
        //   }
        //   reader.onerror = evt => {
        //     console.error(evt);
        //   }
        // },

        cropImageData(file){

          if(file){
            console.log('fileeeee',file);

            this.logoError = false;
            this.logo.width = '';
            this.logo.height = '';
            this.logo.url = '';
            
            // if (!file || file.type.indexOf("image/") !== 0) return this.logoError = true ;
            if ( file.width < 200 || file.height <  45 || file.size > 2097152) return this.logoError = true ;

            this.logo.size = file.size;
            this.logo.width = file.width;
            this.logo.height = file.height;
            this.logo.url = file.cropedImage;

            console.log('this.logo',this.logo);

            this.fileImageChanged = true;
            this.fileImage = file.blobFile;
          }

          console.log('this.fileImage', this.fileImage);
        },


      },
      methods: {
        ...mapActions("entity", ["updateEntity"]),
        onSubmit() {
          this.submitted = true;
          // stop here if form is invalid
          this.$v.$touch();
          if (!this.$v.$invalid) {
            this.form.entity.company_phone = this.companyCountryCode + this.form.entity.company_phone;
            const { id, form, fileImage, fileImageChanged, updateEntity } = this;
            let formData = new FormData();
            formData.append('logo', fileImage);
            formData.append('fileImageChanged', fileImageChanged);
            formData.append('entity', JSON.stringify(form.entity));
            formData.append('entity_setting', JSON.stringify(form.entity_setting));
            // console.log('formData',formData);
            updateEntity({
              id: id,
              params: formData,
            });
            this.$bvModal.hide('editEntity');
          }
        },
        pickImage() {
          // document.getElementById('imagePicker').click();
          this.$bvModal.hide("editEntity");
          this.$bvModal.show("cropImageModal");
        },
        removeImage() {
          this.logo.url = '';
          this.fileImage = '';
          this.fileImageChanged = true;
        },
        onFileChange(e) {
          this.logoError = false;
          this.logo.width = '';
          this.logo.height = '';
          this.logo.url = '';
          let file = e.target.files[0];
          // console.log('file',file)
          if(!file || file.type.indexOf('image/') !== 0) return this.logoError = true;
          this.logo.size = file.size;
          let reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = evt => {
            let logo = new Image();
            logo.onload = () => {
               if( logo.width < 200 || logo.height < 45 || this.logo.size > 2097152 ) {
                return this.logoError = true;
              }
              this.logo.width = logo.width;
              this.logo.height = logo.height;
              this.logoLoaded = true;
              this.logo.url = URL.createObjectURL(file);
            }
            logo.src = evt.target.result;
            this.fileImageChanged = true;
            this.fileImage = file;
            // console.log('this.form',this.form);
          }
          reader.onerror = evt => {
            console.error(evt);
          }
          
        },
        onSelectCompanyCountryCode({ dialCode }) {
          this.companyCountryCode = dialCode;
        },
        updatePhone() {
          this.companyHasPhone = false;
          this.form.entity.company_phone = null;
        },
        ImageData(file){

          this.logoError = false;
          this.logo.width = '';
          this.logo.height = '';
          this.logo.url = '';

          console.log('fileeeee',file);

          if (!file || file.type.indexOf("image/") !== 0) return this.logoError = true ;
          if ( file.width < 200 || file.height <  45 || file.size > 2097152) return this.logoError = true ;

          this.logo.size = file.size;
          this.logo.width = file.width;
          this.logo.height = file.height;
          this.logo.url = file.cropedImage;

          console.log('this.logo',this.logo);

          this.fileImageChanged = true;
          this.fileImage = file.blobFile;
          console.log('this.fileImage', this.fileImage);
        },
      },
      beforeMount() {
        const { getModalInfo } = this;
        if (getModalInfo) {
          // console.log('company data modal', this.getModalInfo);
          this.id = getModalInfo.id;
          if (!getModalInfo.company_phone) {
            this.companyHasPhone = false;
          }
          this.form.entity.company_phone = getModalInfo.company_phone;
          this.form.entity.company_email = getModalInfo.company_email;
          this.logo.url = getModalInfo.logo;
          this.form.entity.package = getModalInfo.package;
          if(getModalInfo.setting){
            getModalInfo.setting.forEach(row => {
              if(row.name == 'temperature_display_unit_for_company'){
                this.form.entity_setting.temperature_display_unit_for_company = row.pivot ? row.pivot.value : '';
              }
            });
          }
        }
      },
    };
    </script>
        
    <style lang="scss" scoped>
      .text-dangerr{
        width:364px;
        margin:12px auto 0px auto;
        font-family: 'Lato';
font-style: normal;
font-weight: 500!important;
font-size: 12px!important;
line-height: 19px!important;
/* or 158% */

text-align: center;
letter-spacing: 0.25px!important;

/* #F46A6A */

color: #F46A6A!important;

opacity: 0.8!important;
      }
      .current-phone.d-flex.align-items-center{
        margin-left:39px;
      }
      .d-flex.justify-content-center.align-items-center.changes-btn {
    margin: 56px auto 33px auto;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 22px;
    text-transform: capitalize;
    
}
button.submit-btn.btn.btn-primary {
  width:415px!important;
    height:44px!important;
    border-radius: 22px;
    
font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
text-transform: capitalize;

text-align: center;
letter-spacing: 0.25px;

color: rgba(255, 255, 255, 0.87);
}



      h5.Temp-head {
    margin-left: 39px;
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 188.5%;
    color: #787878;
    margin-bottom: 28px;
}
      .phone-input-wrapper {
    display: grid;
    grid-template-columns: 106px 294px;
    margin-left: 38px!important;
    height:55px!important;
}
.phone-input {
        background : #F2F2F2; 
        border: none;
        border-radius: 4px!important;
        height:55px!important;
      }
 .seperator-line{
height:1px;
width:415px!important;
margin:0px auto 39px auto;
background: #000000;
opacity: 0.08;
  }
  .seperator-line2{
height:1px;
width:415px!important;
margin:0px auto 25px auto;
background: #000000;
opacity: 0.08;
  }
  p.textt-muted{
    font-family: 'Lato';
font-style: normal;
font-weight: 700!important;
font-size: 12px!important;
line-height: 17px!important;
text-align: center;
letter-spacing: 0.25px!important;
margin:34px auto 0px auto;
width:370px;
color: #939393!important;

opacity: 0.8!important;
  }
p.text-muted {
    font-family: 'Lato';
font-style: normal;
font-weight: 700!important;
font-size: 12px!important;
line-height: 17px!important;
margin-bottom:20px!important;

text-align: center;
letter-spacing: 0.25px!important;
margin:0px auto 33px auto;
width:304px;
color: #939393!important;

opacity: 0.8!important;
}
    .kiosk-form-wrapper {
      padding: 0;
      .form-section {
        margin: 30px 0;
    
      &:first-child {
          margin-top: 0;
        }
        
      }
     h4 {
        color:#000000;
        font-size: 17px;
      }
      p {
        font-size: 12px;
      }
      .camera-BG {
        display: inline-flex;
        width: 106px;
        height: 106px;
        align-items: center;
        justify-content: center;
        background:#F2F2F2;
        border-radius: 50%;
        text-align: center;
        margin-bottom: 12px;
        border: none;
      }
    
      .red-border {
        border: 1.5px solid #F46A6A;
      }
    
      .img-company-bg {
        width: 383px;
        height: 107px;
        border: none;
        opacity: 0.45;
        border-radius: 18px;
        position: relative;
      }
    
      .mdi{
        font-size: 25pt;
        color: #8C8C8C;
        opacity: 0.65;
      }
    
      
    
      .close-btn{
        position: absolute;
        top: 6%;
        right: 5%;
        cursor: pointer;
        color: red;
      }
    
     
    
    }
  
   
    .remove-company-logo-btn {
        position:absolute; 
        top:175px; 
        left:45%;
        width:68px;
        height:25px;
        border: none;
        color: #fff;
        font-family: 'Lato';
        font-style: normal;
        font-weight: 400;
        font-size: 14px;
        line-height: 17px;
        /* identical to box height */

        text-align: center;

        color: #FFFFFF;
        border-radius: 16px;
        background: #F46A6A;;
        z-index: 5 !important;
      }
    
    .phone-input_custom {
      width: calc(100% - 15px);
       margin-left: auto;
    }

    .change-text {
      text-decoration: underline !important;
      color: #50a5f1;
    }
    </style>
    <style lang="scss">
      
      div#editEntity {
        div#editEntity___BV_modal_content_ {
    margin: 59px auto;
}
div#editEntity___BV_modal_body_ {
  padding: 0px!important;
  .form-radio-wrapper_custom {
    margin-left: 38px;
   
}
.form-radio-wrapper_custom.d-flex.align-items-center.company-radiocloud {
  .standalone-radio.custom-control.custom-radio {
    margin-right: 64px;
}
label.custom-control-label {
  padding-left: 20px;
  font-family: 'Lato';
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 17px;
  padding-top:2px;

  letter-spacing: 0.25px;

/* #606060 */

color: rgba(96, 96, 96, 0.87);
}
.custom-control-input:checked ~ .custom-control-label::before {
    color: #fff;
    border-color: #C7C7C7;
    background-color: #C7C7C7;
    opacity:0.3;
    width: 20px;
    height: 20px;

}
.custom-control-input ~ .custom-control-label::before {
    color: #fff;
    border-color: #C7C7C7;
    background-color: #C7C7C7;
    opacity:0.3;
    width: 20px;
    height: 20px;

}
.custom-control-input:checked ~ .custom-control-label::after {
    color: #fff;
    background-image: none;
    border-color: #103F5E;
    border-radius: 50%;
    background-color: #103F5E;
    width: 12px;
    height: 12px;
    top:5.5px;
    left:-20px;

}
.custom-control-input:checked ~ .custom-control-label{
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
/* identical to box height, or 106% */

letter-spacing: 0.25px;
padding-top:2px;

color: #103F5E;
}
}
.form-radio-wrapper_custom.d-flex.align-items-center.company-radioTemp {
  .f-radio.custom-control.custom-radio {
    margin-right: 128px;
}
label.custom-control-label {
  padding-left: 20px;
  font-family: 'Lato';
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 17px;
  padding-top:2px;

  letter-spacing: 0.25px;

  /* #606060 */

  color: rgba(96, 96, 96, 0.87);
}
.custom-control-input:checked ~ .custom-control-label::before {
    color: #fff;
    border-color: #C7C7C7;
    background-color: #C7C7C7;
    opacity:0.3;
    width: 20px;
    height: 20px;

}
.custom-control-input ~ .custom-control-label::before {
    color: #fff;
    border-color: #C7C7C7;
    background-color: #C7C7C7;
    opacity:0.3;
    width: 20px;
    height: 20px;

}
.custom-control-input:checked ~ .custom-control-label::after {
    color: #fff;
    background-image: none;
    border-color: #103F5E;
    border-radius: 50%;
    background-color: #103F5E;
    width: 12px;
    height: 12px;
    top:5.5px;
    left:-20px;

}
.custom-control-input:checked ~ .custom-control-label{
  font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 16px;
line-height: 17px;
/* identical to box height, or 106% */

letter-spacing: 0.25px;
padding-top:2px;

color: #103F5E;
}
}

  .page-headercon{
    
    .header-titlename {
      width:100%;
      // display: flex;
      // align-items: center;
      // justify-content: center;
      h4.edit-company {
        margin-top:41px;
        margin-bottom:42px;
        font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 17px;
line-height: 20px;
text-align: center;

color: #000000;
}
    
}
  }
} 
}
    </style>