<template>
    
  <Layout>
    <b-modal  id="editEntity" hide-footer hide-header size="md" scrollable>
      <EditEntity  :cropImageData="cropImageData" />
    </b-modal>

    <cropperImage :area="cropArea" :type="cropType" :errorMessage="cropErrorMessage" :minHeight="45" :minWidth="200" :ratio="0" :maxSize="2097152"
     :message="cropMessage" @croppedImageEvent=showEditEntityModal @closeCroppedImageModal=showEditEntityModal />

    <AlertFoundActiveSession v-if="company.package == 'Cloud'"/>
    <PageHeader :title="title" className="d-flex align-items-center justify-content-between"/>
      
    <div class="card">

      <div class="card-body">

        <div class="text-center">
          <div class="camera-BG" v-if="!company.logo">
            <i class="mdi mdi-camera"></i>
          </div>
          <p class="text-muted" v-if="!company.logo"><strong>Note: </strong>Logo needs to be at least 200px width, 45px height and 2MB max size.</p>
          <div v-if="company.logo">
            <img :src="company.logo" alt="" class="img-company-bg">
          </div>
          <b-button variant="primary" pill class="edit-btn" :disabled="disabledEdit" size="sm" v-b-modal="'editEntity'" @click.stop="setData(company)"> Edit </b-button>
          <div class="seperator-line"></div>
        </div>

        <div class="">
          <div class="company-info row">
            <div class="company-info__card col-12  col-sm-12 col-lg-4">
              <div>
                <h6 class="text-muted">Company Name</h6>
                <p class="paragraph-muted">{{ company.name }}</p>
              </div>
              <div>
                <h6 class="text-muted">Phone Number</h6>
                <p class="paragraph-muted"> +{{ company.company_phone }}</p>
                <!-- <p> +{{ company.countryCode}}{{ company.company_phone }}</p> -->
              </div>
            </div>
    
            <div class="company-info__card  col-12 col-sm-12 col-lg-4 ">
              <div>
                <h6 class="text-muted">Subdomain</h6>
                <p class="paragraph-muted">  {{ company.subdomain }}</p>
              </div>
              <div>
                <h6 class="text-muted">Package</h6>
                <p class="paragraph-muted">  {{ company.package }}</p>
              </div>
            </div>

            <div class="company-info__card  col-12 col-sm-12 col-lg-4 ">
              <div>
                <h6 class="text-muted">Number of kiosks</h6>
                <p class="paragraph-muted">{{ company.kiosks }}</p>
              </div>
              <div>
                <h6 class="text-muted">Temperature Unit</h6>
                <p v-if="temperature_unit == 'c'" class="paragraph-muted">°C</p>
                <p v-else class="paragraph-muted">°F</p>
              </div>
            </div>
            
          </div>

          <div class="seperator-line vp-my-20"></div>
        </div>
        
        <div class="vp-mt-20" style="position: relative;">
          <h6 class="text-muted">Api Integration</h6>

          <!-- Generate Token -->
          <Transition mode="in-out" >
            <div v-if="!token" class="vp-mb-10" style="position:absolute">
              <button class="btn btn-primary vp-mr-7 vp-mb-10" :disabled="tokenLoader" @click="generateClientToken">
                Generate Token
              </button>

              <b-spinner v-if="tokenLoader" />
            </div>
          </Transition>

          <!-- Token Form -->
          <Transition name="delete-token-form">
            <div v-if="token && token.length > 0" class="token-form" style="position:absolute">
              <!-- <Transition mode="in-out"> -->
          <!-- <Transition name="deleteFormTransition" mode="in-out" > -->

                <div class="d-flex justify-content-between align-items-center vp-width-680">
                  <vp-input width="500" :readOnly="true" type="password" :passwordIcon="token.length > 0 && !tokenLoader" label="Token" v-model="token" :isLoading="tokenLoader"/>

                  <button v-show="token" id="copy-text-btn" class="btn btn-primary" @click="copyText">
                    <i class="copy-btn fa fa-regular fa-copy fa-lg vp-font-size-25 vp-mt-5"></i>
                  </button>

                  <button class="btn btn-outline-danger" :disabled="tokenLoader" v-b-modal="'confirm-delete'">Delete Token</button>

                  <b-tooltip
                    target="copy-text-btn"
                    variant="primary"
                    placement="top"
                  >
                    Copy Token
                  </b-tooltip>
                </div>
              <!-- </Transition> -->
            </div>
          </Transition>
        </div>
      </div>
    </div>
    <b-modal id="confirm-delete" hide-footer hide-header>
      <ConfirmDeleteModal @confirm-delete="deleteToken"/>
    </b-modal>

  </Layout>
</template>

<script>
  import { mapActions, mapGetters } from "vuex";
  import Layout from "../../layouts/main";
  import PageHeader from "@/components/page-header";
  import EditEntity from "@/components/entity/NewEditEntity";
  import AlertFoundActiveSession from "@/components/emergency/AlertFoundActiveSession";
  // import cropImageCell from "@/components/sharedCells/CropImageCell";
  import cropperImage from "@/components/sharedCells/CropperImage";
  import entityService from "@/services/entity.js"
  import ConfirmDeleteModal from "./ConfirmDeleteModal.vue";

  export default {
    name: "companyDetails",
    title: "Company Details",
    components: {
    Layout,
    PageHeader,
    EditEntity,
    AlertFoundActiveSession,
    // cropImageCell,
    cropperImage,
    ConfirmDeleteModal
},
    data() {
      return {
        title: "Company Details",
        company: null,
        cropMessage : 'Image needs to be at least 200px width, 45px height and 2MB max size.',
        cropErrorMessage : 'Couldn’t upload your logo because it needs to be at least 200px width, 45px height and 2MB max size.',
        cropArea : 'box',
        cropType : 'Logo',
        disabledEdit : false,
        cropImageData : null,
        token : "",
        tokenLoader : false,
        temperature_unit : null,
      };
    },
    watch:{
      getEntityDataById(entity){
        const { setCurrentEntity } = this;
        setCurrentEntity(entity);
        // console.log('this.getEntityDataById', entity);
        this.company = entity;
        if(this.company.setting){
        this.company.setting.forEach(row => {
            if(row.name == 'temperature_display_unit_for_company'){
              this.temperature_unit = row.pivot ? row.pivot.value : '';
            }
        });
      }
      },
    },
    computed: {
      ...mapGetters("authfack", [
        "loadingStatus",
        "getUserInfo",
        "currentEntity",
        "userDetails",
      ]),
      ...mapGetters("entity", [
        "getEntityDataById",
      ]),
      userEmail() {
        return this.userDetails && this.userDetails.email;
      },  
    },
    methods: {
      ...mapActions("modal", [ "setData" ]),
      ...mapActions("authfack", [ "setCurrentEntity" ]),
      ...mapActions("entity", [ "fetchEntityDataById", 
        // "fetchCropImageData" 
      ]),
      copyText(){
        navigator.clipboard.writeText(this.token);
        this.$toast.success("Token Copied");
      },
      async generateClientToken() {
        try{
          this.tokenLoader = true
          const res = await entityService.createClientToken();
          this.token = res?.data    
        }catch(err){
          console.log(err)
        }finally{
          this.tokenLoader = false
        }
      },
      async deleteToken() {
        try{
          this.tokenLoader = true
          await entityService.deleteClientToken();
          this.token = ""
        }catch(err){
          console.log(err)
        }finally{
          this.tokenLoader = false
        }
      },
      showEditEntityModal(data){

        this.$bvModal.show("editEntity");
        if(data){
          this.cropImageData = null;
          setTimeout(()=>{
            // console.log('dataaaaaa2', data);
            this.cropImageData = data;
            // this.fetchCropImageData(data);
          },50)
        }
      }
    },
    created(){
      this.company = this.getEntityDataById;
      this.token = this.getEntityDataById?.public_clients_token || ""
      if(this.company && this.company.package == 'Standalone' && this.userEmail != 'lt_techteam@visipoint.com') this.disabledEdit = true;
      if(this.company.setting){
        this.company.setting.forEach(row => {
            if(row.name == 'temperature_display_unit_for_company'){
              this.temperature_unit = row.pivot ? row.pivot.value : '';
            }
        });
      }
    },
    async beforeMount() {
      await this.fetchEntityDataById();
    },
  };
</script>
        
<style lang="scss" scoped>
  p.paragraph-muted {
    margin-bottom: 23px!important;
    font-family: 'Lato';
    font-style: normal;
    font-weight: 400!important;
    font-size: 16px!important;
    line-height: 19px!important;
    color: #495057!important;
  }
  h6.text-muted {
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700!important;
    font-size: 14px!important;
    line-height: 17px!important;
    color: #C7C7C7!important;
  }
  .seperator-line{
    height:1px;
    width:990px!important;
    margin:0px auto 33px auto;
    background: #000000;
    opacity: 0.08;
  }
  button.btn.edit-btn.btn-primary.btn-sm.rounded-pill {
    width: 111px!important;
    height: 33px!important;
    border-radius: 16.6275px!important;
    font-family: 'Lato';
font-style: normal;
font-weight: 400!important;
font-size: 16px!important;
line-height: 19px!important;
text-align: center;
margin-bottom:21px!important;
color: #FFFFFF!important;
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


color: #939393!important;

opacity: 0.8!important;
}
  .card-body{
    height:575px;
    padding:33px 45px 38px 45px !important;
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
    margin-bottom: 17px;
  }
    
  .img-company-bg {
    width: 250px;
    height: 83px;
    border: none;
    border-radius: 18px;
    position: relative;
    margin-bottom: 14px;
  }

  .mdi{
    font-size: 25pt;
    color: #8C8C8C;
    opacity: 0.65;
  }

  .company-info__card {
    position: relative;
  
    & > div {
      margin-bottom: 20px;
  
      &:last-child {
        margin-bottom: 0;
  
        @media  screen and (max-width: 991px) {
          margin-bottom: 20px;
      }
      }
    }
  
    h6 {
      margin-bottom: 7px;
    }
    p {
      margin-bottom: 0;
    }
  
    &:after {
      content: '';
      position: absolute;
      width: 1px;
      height: 80%;
      right: 0;
      top: 10%;
      opacity: 0.08!important;
      background-color: #000000!important;
  
      @media  screen and (max-width: 991px) {
        display: none;
      }
    }
  
    &:last-child::after {
      display: none;
    }
  
    @media screen and (min-width: 992px){
      padding :0 60px;
  
      &:first-child {
        padding-left: 12px;
      }
  
      &:last-child {
        padding-right: 12px;
      }
    }
  }

  .copy-btn{
    cursor: pointer !important;
  }


.delete-token-form-leave-to{
  transform : translateX(1024px);
}
.v-leave-to {
  transform : translateX(1024px);
}

.v-leave-active {
  transition: transform .3s;
}
.delete-token-form-leave-active{
  transition: transform .4s;
}
</style>

<style lang="scss">
.tooltip .tooltip-inner {
  border-radius: 6px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 600 !important;
  font-size: 12px !important;
  line-height: 14px !important;
  text-align: center;
}

</style>
    