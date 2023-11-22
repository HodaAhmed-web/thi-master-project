<script>
import { mapGetters, mapActions } from "vuex";
import {
  required,
  between,
  numeric,
  requiredIf,
  maxLength,
  email,
} from "vuelidate/lib/validators";
import store from "@/state/store";
import Multiselect from "vue-multiselect";
// import ImageUploader from "vue-image-upload-resize";
import VueCountryCode from "vue-country-code";

export default {
  name: "UserForm",
  props: {
    data: {
      type: Object,
      required: false,
    },
  },
  components: { Multiselect, VueCountryCode },
  data() {
    return {
      form: {
        user: {
          id: null,
          first_name: '',
          last_name: '',
          email: '',
          phone: '',
          image: '',
          is_image_changed : false,
          user_type_id: '',
          rfid_number: '',
          user_user_id: '',
          system_user: false,
          department_id: '',
          role_id: null,
          is_revoked: false,
          company_name: '',
          vehicle_registration: '',
          current_entity : {},
          
        },
        entity: {
          entity_id: null,
        },
      },
      imageToDisplay: null,
      hasPassword: null,
      userTypes: [],
      roles: [],
      departments: [],
      submitted: false,
      update: false,
      backup: false,
      imageSizeError: "",
      userProfile: null,
      hasImage: false,
      imgSpinner: false,
      userCountryCode: null,
      countryCodeChanged: false,
      imgMinSizeErr: false,
      userPhone: null,
      currentPhone: true,
      userRole: null,
      user_roles_list: [
        { id: "Admin", name: "Admin" },
        { id: "Employee", name: "Employee" },
        { id: "Fire warden", name: "Fire warden" },
      ],
      isDefaultUser : false,
      imageError: false,
      imageUrl: null,
      image: {
        size:'',
        height:'',
        width:'',
        url: '',
      },
    };
  },
  validations: {
    form: {
      user: {
        first_name: { required },
        last_name: { required },
        email: {
          email,
          required: requiredIf(function () {
            const {
              form: {
                user: { phone, system_user },
              },
            } = this;
            return system_user && !phone;
          }),
        },
        phone: {},
        company_name: {
          maxLength: maxLength(30),
        },
        vehicle_registration: {
          maxLength: maxLength(30),
        },
        user_type_id: { required },
        user_user_id: { required },
        system_user: {
          required,
          between: between(0, 1),
        },
      },
    },
    userPhone: {
      required: requiredIf(function () {
        const {
          form: {
            user: { email, system_user, phone },
          },
        } = this;
        return system_user && !email && !phone;
      }),
      numeric,
    },
  },
  computed: {
    ...mapGetters("users", [
      "getLoading",
      "getUserRoles",
      "getDepartments",
      "getFormErrors",
      "getModalState",
    ]),
    ...mapGetters("userType", ["getAllUsersTypes"]),
    ...mapGetters("modal", ["getModalInfo"]),
    ...mapGetters("authfack", ["currentEntity" ,"userDetails"]),
    ...mapGetters("entity", ["getCropImageData"]),

    getPhone() {
      return `${this.userCountryCode}${this.form.user.phone}`;
    },
  },
  watch: {
    // "form.user.image"(imgObj) {
    //   if (typeof imgObj == "object") {
    //     this.imageToDisplay = URL.createObjectURL(imgObj);
    //   }
    // },
    getModalState(state) {
      state == true && this.$bvModal.hide("add-edit-user");
    },
    userRole(role) {
      if (role && role.id == "System User") {
        this.form.user.system_user = true;
      } else {
        this.form.user.system_user = false;
      }
    },
    userPhone(phone) {
      // console.log('phonephonephone',phone);
      if (phone && phone / length > 0) {
        this.form.user.phone = `${this.userCountryCode}${phone}`;
      } else {
        this.form.user.phone = null;
      }
    },
    // getCropImageData(data){
    //   this.imageError = false;
    //   this.image.width = '';
    //   this.image.height = '';
    //   this.image.url = '';
    //   // let file = e.target.files[0];
    //   let file = data.croppedFile;
    //   // console.log('file',file)
    //   if(!file || file.type.indexOf('image/') !== 0) return this.logoError = true;
    //   this.image.size = file.size;
    //   let reader = new FileReader();
    //   reader.readAsDataURL(file);
    //   reader.onload = evt => {
    //     let image = new Image();
    //     image.onload = () => {
    //         if( image.width < 200 || image.height < 45 || this.image.size > 2097152 ) {
    //         return this.imageError = true;
    //       }
    //       this.image.width = image.width;
    //       this.image.height = image.height;
    //       this.imageLoaded = true;
    //       // this.logo.url = URL.createObjectURL(file);
    //       this.image.url = data.croppedImageURI;

    //     }
    //     image.src = evt.target.result;
    //     this.form.user.image = file;
    //     this.form.user.is_image_changed = true;
    //   }
    //   reader.onerror = evt => {
    //     console.error(evt);
    //   }
    // },
    getCropImageData(file){
      this.imageError = false;
      this.image.width = '';
      this.image.height = '';
      this.image.url = '';
      
      console.log('fileeeee',file);

      // if (!file || file.type.indexOf("image/") !== 0) return this.imageError = true ;
      if ( file.width < 200 || file.height <  45 || file.size > 2097152) return this.imageError = true ;

      this.image.size = file.size;
      this.image.width = file.width;
      this.image.height = file.height;
      this.image.url = file.cropedImage;
      // console.log('this.image',this.image);
      this.form.user.image = file.blobFile;
      this.form.user.is_image_changed = true;
      console.log('this.form.user.image', this.form.user.image);
    },
  },
  mounted() {
    this.fetchAllUserType();
    this.fetchUserRoles();
    this.fetchDepartments();
    this.updateUserInformation();
    Object.keys(this.$route.params).length > 1
      ? (this.form.user.user_type_id = this.$route.params)
      : "";
  },
  methods: {
    ...mapActions("authfack", ["fetchuserDetails"]),
    ...mapActions("users", [
      "createUser",
      "updateUserAction",
      "fetchUserRoles",
      "fetchDepartments",
    ]),
    ...mapActions("userType", ["fetchAllUserType"]),
    ...mapActions("entity", ["fetchCropImageData"]),
    dataURLtoFile(dataUrl, fileName) {
      let arr = dataUrl.split(","),
        mime = arr[0].match(/:(.*?);/)[1],
        bstr = atob(arr[1]),
        n = bstr.length,
        u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      return new File([u8arr], fileName, { type: mime });
    },
    setImage (output) {
      if (
        output.info.orgWidth < 250 ||
        output.info.orgWidth > 4096 ||
        output.info.orgHeight < 300 ||
        output.info.orgHeight > 2688
      ) {
        this.imgMinSizeErr = true;
      } else {
        this.imgMinSizeErr = false;
        this.hasImage = true;
        const obj = this.dataURLtoFile(output.dataUrl, output.info.name);
        this.form.user.image = obj;
      }
    },
    startImageResize() {
      this.imgSpinner = true;
    },
    endImageResize() {
      this.imgSpinner = false;
    },
    updateUserInformation() {
      if (this.getModalInfo && Object.keys(this.getModalInfo).length) {
        console.log("update", this.getModalInfo);
        let entity = store.getters["authfack/currentEntity"];


        const user = this.form.user;
        const image = this.image;
        const userData = this.getModalInfo;
        user.current_entity = userData.current_entity;

        if(user.current_entity){
          this.update = true;
          this.backup = false;
          user.user_type_id = userData.current_entity.user_type;
          user.phone = userData.phone;
          user.role_id = userData.current_entity.role;
          user.id = userData.current_entity.user_id;
          user.is_revoked = userData.current_entity.is_revoked == 0 || userData.current_entity.is_revoked == 3  ? true : false
          this.hasPassword = userData.current_entity && userData.current_entity.hasPassword;
          console.log('user.current_entity', user.current_entity);

          let imageProfile = userData.image;
          if (imageProfile) {
            imageProfile = imageProfile.replace("entity_id", entity.id);
          }
          this.imageToDisplay = imageProfile;

          if(userData.current_entity && userData.current_entity.image){
            user.image = userData.current_entity.image;
            user.is_image_changed = false;
            image.url = userData.current_entity.image
          }

        }else{
          user.user_type_id = userData.user_type;
          user.phone = userData.phone;
          user.role_id = userData.role_id;

          if(userData.image){
            user.is_image_changed = true;
            user.image = userData.image;
            this.image.size = userData.size;
            this.image.height = userData.height;
            this.image.width = userData.width;
            this.image.url = userData.url;
          }
        }


        user.user_user_id = userData.user_user_id;
        user.system_user = userData.system_user == 1 ? true : false;
        user.rfid_number = userData.rfid_number;

        // personal info
        user.first_name = userData.first_name;
        user.last_name = userData.last_name;
        user.email = userData.email;

        // console.log('userPhone',this.userPhone);

        user.company_name = userData.company_name;
        user.vehicle_registration = userData.vehicle_registration;

        // hide current phone wrapper if phone is null.
        if (!userData.phone) {
          this.currentPhone = false;
        }
        if (userData.system_user == 1) {
          this.userRole = { id: "System User", name: "System User" };
        }
        console.log('this.this.form.user',this.form.user);
      }
    },
    generateUserID() {
      let length = 8,
        charset =
          "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
        retVal = "";
      let i = 0,
        n = charset.length;
      for (; i < length; ++i) {
        retVal += charset.charAt(Math.floor(Math.random() * n));
      }
      this.form.user.user_user_id = "VP-" + retVal;
    },
    onSubmit() {
      this.submitted = true;
      this.$v.$touch();
      this.$v.$error ? "" : this.submission();
    },
    submission() {
      const { createUser, updateUserAction, update } = this;
      const { entity_id } = this.form.entity;
      const {
        user_user_id,
        first_name,
        last_name,
        email,
        phone,
        image,
        rfid_number,
        user_type_id,
        system_user,
        password,
        company_name,
        vehicle_registration,
        role_id,
        is_image_changed
      } = this.form.user;
      let formData = new FormData();
      formData.append("entity_id", entity_id);
      formData.append("user_user_id", user_user_id);
      formData.append("first_name", first_name);
      formData.append("last_name", last_name);
      formData.append("company_name", company_name ? company_name : '');
      formData.append( "vehicle_registration", vehicle_registration ? vehicle_registration : '');
      (email || update) && formData.append("email", email ? email : '');
      (phone || update) && formData.append("phone", phone ? phone : '');
      if(image || update){
        formData.append("image", image ?? '' );
        formData.append("is_image_changed", is_image_changed );
      }
      (rfid_number || update) && formData.append("rfid_number", rfid_number ? rfid_number : '');
      formData.append("user_type_id", user_type_id ? user_type_id.id : '');
      formData.append("system_user", system_user == true ? 1 : 0);
      formData.append("role_id", role_id ? role_id.id : '');
      password && formData.append("password", password);
      // console.log("formData", formData, this.form.user);
      if(update){
        console.log('updateupdate');
        updateUserAction({ id: this.data.id, user: formData }).then(() => {
          this.$emit('changeUserStatusOrDeleted', this.form.user);
        })
      }else{
        console.log('notupdateupdate');
        createUser(formData).then(() => {
          this.$emit('changeUserStatusOrDeleted');
        });
      }
      this.fetchCropImageData({});
    },
    onSelectUserCountryCode({ dialCode }) {
      this.userCountryCode = dialCode;
    },
    onChangeToUpdatePhone() {
      this.currentPhone = false;
    },
    pickImage() {
      // document.getElementById('imagePicker').click();
      let backupData = {
        backup : true,
        id : this.form.user.id,
        first_name : this.form.user.first_name,
        last_name : this.form.user.last_name,
        email: this.form.user.email,
        phone: this.form.user.phone,
        userCountryCode: this.userCountryCode,
        user_type: this.form.user.user_type_id,
        rfid_number: this.form.user.rfid_number,
        user_user_id: this.form.user.user_user_id,
        system_user: this.form.user.system_user,
        department_id: this.form.user.department_id,
        company_name: this.form.user.company_name,
        vehicle_registration: this.form.user.vehicle_registration,
        role_id: this.form.user.role_id,
        current_entity : this.getModalInfo.current_entity,
        is_image_changed : this.form.user.is_image_changed,
        image: this.form.user.image,
        size : this.image.size,
        height : this.image.height,
        width : this.image.width,
        url : this.image.url,
      }
      this.$emit('storeBackupUserData', backupData);
      // setTimeout(()=>{
        this.$bvModal.hide("add-edit-user");
        this.$bvModal.show("cropImageModal");
      // },100)

     
      setTimeout(() => {
        var el = document.querySelector('.cropper-container .cropper-crop-box .cropper-face');
        if(el) el.style.borderRadius = "50%";    
      },50);

    },
    removeUserImage() {
      this.image.url = null;
      this.form.user.image = null;
      this.form.user.is_image_changed = true;
      this.fetchCropImageData({});
    },
    setResetModal() {
      this.$bvModal.hide("add-edit-user");
    },
  },
  beforeMount() {
    this.form.entity.entity_id = this.currentEntity.id;
  },
  created(){
    // console.log('this.getUserRoles',this.getUserRoles);
    // console.log('this.userDetails',this.userDetails.user_id);
    // console.log('this.this.form.user.id',this.form.user.id);
    // console.log("this.userDetails", this.userDetails);
    if(this.getModalInfo && this.getModalInfo.current_entity){
      this.isDefaultUser = this.getModalInfo.current_entity.is_default_user;
    }
    // console.log("socket connected: ", this.$socket.connected);
    // this.$socket.emit("message", "Socket Works From usersGrid!!!");
    // this.$socket.emit("join", { entity : this.currentEntity.id });
  },
  // sockets: {
  //   connect() {
  //     // Fired when the socket connects.
  //     console.log("server connected");
  //   },
  //   disconnect() {
  //     console.log("server disconnected");
  //   },
  //   update(data) {
  //     console.log("update row", data);
  //   },
  //   welcome(data) {
  //     console.log("welcome", data);
  //   },
  //   pongUpdateUserRole(data) {
  //     console.log("pongUpdateUserRole", data.data); 
  //   },
  // },
};
</script>

<template>
    <b-row class="main-user-form">
      <b-col cols="12">
        <slot name="modal-header">
          <div class="modal-header flex-row">
            <h5 class="modal-title">
                <slot name="modal-title" class="font-weight-normal">
                <span class="font-weight-normal">
                    {{ update ? "Edit User" : "Add User" }}
                </span>
                </slot>
            </h5>
            <button type="button" class="header-close" aria-label="headerCloseLabel" @click="setResetModal">
                <span aria-hidden="true">&times;</span>
            </button>
          </div>
        </slot>
      <b-row>
        
        <b-form id="form" class="form-horizontal" @submit.prevent="onSubmit">
          <div class="card custom-card personal-information">
            <template v-if="!isDefaultUser">
              <div
                class="
                  d-flex
                  justify-content-between
                  align-items-center
                  pb-3
                "
              >
                <!-- user image  -->
                <div class="user-avatar">
                  <button v-if="!image.url" type="button" @click="pickImage" class="camera-BG" :class="{ 'red-border' : imageError }">
                    <b-form-file accept="image/*" id="imagePicker" class="d-none"></b-form-file>
                    <span class="d-block"><i class="mdi mdi-camera no-user-camera"></i></span>

                  </button>
                  <div v-if="image.url">
                    <img :src="image.url" class="hasImage userImage"/>
                    <div class="img-bg__cover"></div>
                      <b-form-file accept="image/*" id="imagePicker" class="d-none"/>
                      <span class="d-block text-center">
                        <!-- <i type="button" @click="pickImage" class="mdi mdi-camera user-camera"></i> -->
                        <i type="button" @click="removeUserImage()" class="remove-user-image-btn">Remove</i>
                      </span>
                  </div>
                </div>
              </div>
              <p class="user-image-message" v-if="!imageError"><b>Note: </b> Image needs to be between 250px - 4096px width, 300px - 2688px height and 3MB as a max size.</p>
              <p class="text-dangerr" v-if="imageError" >Image needs to be between 250px - 4096px width, 300px - 2688px height and 3MB as a max size.</p>
              <p
                v-if="imgMinSizeErr"
                class="mb-0 text-danger border-bottom py-1"
              >
                The image needs to be between 250px - 4096px width and 300px -
                2688px height.
              </p>
              <div class="row my-3">
                <!-- ID -->
                <div class="col-sm-12 col-md-6 my-2">
                  <div class="d-flex align-items-center">
                    <label class="mb-0" id="user-id" for="user-id">ID</label>
                    <div v-if="!form.user.user_user_id">
                      <b-button
                        class="p-0 mx-2 font-weight-bold"
                        variant="link"
                        @click="generateUserID"
                        >Generate</b-button
                      >
                    </div>
                  </div>
                  <b-form-input
                    name="user_user_id"
                    id="user-id"
                    placeholder="Add ID"
                    v-model="form.user.user_user_id"
                    :class="{
                      'is-invalid':
                        submitted && $v.form.user.user_user_id.$error,
                    }"
                  />
                  <div
                    class="text-danger"
                    v-if="submitted && !$v.form.user.user_user_id.required"
                  >
                    <span class="font-size-15 font-weight-normal"
                      >User Id is required</span
                    >
                  </div>
                </div>
                <!-- RFID -->
                <div class="col-sm-12 col-md-6 my-2">
                  <label class="mb-0" id="rfid" for="rfid">RFID</label>
                  <b-form-input
                    class="input-hide-arrow"
                    name="rfid_number"
                    id="rfid"
                    placeholder="Add RFID"
                    v-model="form.user.rfid_number"
                    type="number"
                    @wheel="$event.target.blur()"
                  />
                </div>
              </div>
            </template>
            <div class="form-groups">
              <h5 class="text-muted mb-2">Personal Information</h5>
              <template v-if="!isDefaultUser">
                <!-- user type  -->
                <b-form-group
                  label-cols-sm="4"
                  label-cols-lg="4"
                  id="userType"
                  label="User type"
                  label-for="userType"
                >
                  <div>
                    <multiselect
                      id="userType"
                      class="user-types-select"
                      v-model="form.user.user_type_id"
                      :options="getAllUsersTypes"
                      placeholder="Select User Type"
                      :show-labels="false"
                      label="name"
                      :allowEmpty="true"
                      :class="{
                        'has-error':
                          submitted &&
                          $v.form.user.user_type_id &&
                          !$v.form.user.user_type_id.required,
                      }"
                      :disabled="
                        !this.update &&
                        Object.keys(this.$route.params).length > 0
                          ? true
                          : false
                      "
                    >
                      <template slot="option" slot-scope="props">
                        <div class="option__desc">
                          <span
                            v-if="props.option.children"
                            class="option__name font-weight-bold"
                            >{{ props.option.name }}</span
                          >
                          <span
                            v-else
                            class="
                              option__usertype__child
                              font-weight-bold
                              ml-1
                            "
                            >- {{ props.option.name }}</span
                          >
                        </div>
                      </template>
                    </multiselect>
                    <div
                      v-if="submitted && !$v.form.user.user_type_id.required"
                      class="text-danger"
                    >
                      <span class="font-size-15 font-weight-normal"
                        >User Type is required</span
                      >
                    </div>
                  </div>
                </b-form-group>
              </template>
              <!-- first name  -->
              <b-form-group
                label-cols-sm="4"
                label-cols-lg="4"
                id="first-name"
                label="First Name"
                label-for="first-name"
              >
                <div>
                  <b-form-input
                    id="first-name"
                    name="first_name"
                    v-model="form.user.first_name"
                    placeholder="Add First Name"
                    :class="{
                      'is-invalid': submitted && $v.form.user.first_name.$error,
                    }"
                  />
                  <div
                    class="text-danger"
                    v-if="submitted && !$v.form.user.first_name.required"
                  >
                    <span class="font-size-15 font-weight-normal"
                      >First Name is required</span
                    >
                  </div>
                </div>
              </b-form-group>
              <!-- last name  -->
              <b-form-group
                label-cols-sm="4"
                label-cols-lg="4"
                id="last-name"
                label="Last Name"
                label-for="last-name"
              >
                <div>
                  <b-form-input
                    id="last-name"
                    name="last_name"
                    v-model="form.user.last_name"
                    placeholder="Add Last Name"
                    :class="{
                      'is-invalid': submitted && $v.form.user.last_name.$error,
                    }"
                  />
                  <div
                    class="text-danger"
                    v-if="submitted && !$v.form.user.last_name.required"
                  >
                    <span class="font-size-15 font-weight-normal"
                      >Last Name is required</span
                    >
                  </div>
                </div>
              </b-form-group>
              <template v-if="!isDefaultUser">
                <!-- email  -->
                <b-form-group
                  label-cols-sm="4"
                  label-cols-lg="4"
                  id="email"
                  label="Email"
                  label-for="email"
                >
                  <div>
                    <b-form-input
                      name="email"
                      v-model="form.user.email"
                      placeholder="Add Email Address"
                      :class="{
                        'is-invalid': submitted && $v.form.user.email.$error,
                      }"
                    />
                  </div>
                  <div
                    class="text-danger"
                    v-if="submitted && !$v.form.user.email.email"
                  >
                    <span>Email field should be a valid email</span>
                  </div>
                </b-form-group>
                <!-- phone  -->
                <b-form-group
                  label-cols-sm="4"
                  label-cols-lg="4"
                  id="phone"
                  label="Phone"
                  label-for="phone"
                >
                  <div
                    v-if="update && currentPhone"
                    class="current-phone d-flex align-items-center"
                  >
                    <p class="mb-0">{{ form.user.phone }}</p>
                    <a @click="onChangeToUpdatePhone" class="change-text ml-2"
                      >Change</a
                    >
                  </div>
                  <div v-else class="phone-input-wrapper">
                    <VueCountryCode
                      :disabledFetchingCountry="false"
                      @onSelect="onSelectUserCountryCode"
                      :enabledCountryCode="true"
                      :preferredCountries="['GB', 'US', 'CN']"
                    />
                    <b-form-input
                      id="phone"
                      name="phone"
                      v-model="userPhone"
                      placeholder="Add Phone Number"
                      :class="{
                        'is-invalid': submitted && $v.userPhone.$error,
                      }"
                    />
                  </div>
                  <div
                    class="text-danger"
                    v-if="submitted && !$v.userPhone.required"
                  >
                    <span>Phone or email is required to be a system user</span>
                  </div>
                  <div
                    v-if="submitted && !$v.userPhone.numeric"
                    class="text-danger w-100"
                  >
                    <span>Phone number should contain only digits.</span>
                  </div>
                </b-form-group>

                <!-- companyName  -->
                <b-form-group
                  label-cols-sm="4"
                  label-cols-lg="4"
                  id="companyName"
                  label="Company Name"
                  label-for="companyName"
                >
                  <div>
                    <b-form-input
                      name="companyName"
                      v-model="form.user.company_name"
                      placeholder="Add Company Name"
                      :class="{
                        'is-invalid':
                          submitted && $v.form.user.company_name.$error,
                      }"
                    />

                    <div
                      class="text-danger"
                      v-if="submitted && !$v.form.user.company_name.maxLength"
                    >
                      <span class="font-size-15 font-weight-normal"
                        >The maximum length is 30 characters.</span
                      >
                    </div>
                  </div>
                </b-form-group>

                <!-- vehicleRegistration  -->
                <b-form-group
                  label-cols-sm="4"
                  label-cols-lg="4"
                  id="vehicleRegistration"
                  label="Vehicle Registration"
                  label-for="vehicleRegistration"
                >
                  <div>
                    <b-form-input
                      name="vehicleRegistration"
                      v-model="form.user.vehicle_registration"
                      placeholder="Add Vehicle Registration"
                      :class="{
                        'is-invalid':
                          submitted && $v.form.user.vehicle_registration.$error,
                      }"
                    />

                    <div
                      class="text-danger"
                      v-if="
                        submitted &&
                        !$v.form.user.vehicle_registration.maxLength
                      "
                    >
                      <span class="font-size-15 font-weight-normal"
                        >The maximum length is 30 characters.</span
                      >
                    </div>
                  </div>
                </b-form-group>

                <!-- role  -->
                <b-form-group
                  v-if="update && form.user.system_user"
                  label-cols-sm="4"
                  label-cols-lg="4"
                  label="User Role"
                  label-for="userRole"
                >
                  <div class="d-flex align-items-center">
                    <multiselect
                      id="userRole"
                      class="custom-multi-select user-roles"
                      v-model="form.user.role_id"
                      :options="getUserRoles"
                      placeholder="Select User Role"
                      :show-labels="false"
                      label="name"
                      :allowEmpty="false"
                      :disabled="form.user.id == userDetails.user_id ? true : false"
                    >
                    </multiselect>
                    <!-- <i v-if="false" @click="userRole = null" class="mdi mdi-close-thick delete-icon"></i> -->
                  </div>
                </b-form-group>
              </template>
            </div>
            <b-row class="actions flex-row pl-3">
              <div
                class="
                  text-center
                  flex-row
                  justify-content-center
                  w-100
                  form-btn
                  flex-row
                "
              >
                <b-button
                  variant="primary"
                  type="submit"
                  pill
                  :disabled="getLoading"
                  class="text-center mt-2 px-5"
                >
                  <i
                    v-if="getLoading"
                    class="bx bx-loader bx-spin font-size-16 align-middle mr-2"
                  ></i>
                  <span v-else>
                    {{ this.update ? "Update" : "Submit" }}
                  </span>
                </b-button>
              </div>
            </b-row>
          </div>
        </b-form>
      </b-row>
    </b-col>
  </b-row>
</template>

<style lang="scss">
@import "@/design/user_form_modals.scss";

div#add-edit-user {
    div#add-edit-user___BV_modal_content_ {
      width: 491px;
      background: #FFFFFF;
      box-shadow: 0px 1px 40px 3px rgb(0 0 0 / 5%);
      border-radius: 26px !important;
      div#add-edit-user___BV_modal_body_{
        padding:0px!important;
        
        .modal-title-head{
            .title-head {
              font-family: 'Lato';
              font-style: normal;
              font-weight: 700;
              font-size: 17px;
              line-height: 20px;
              margin:40px auto 40px auto;
              color: #000000;
              margin-right: 141px;
              p{
                font-family: 'Lato';
                font-style: normal;
                font-weight: 700;
                font-size: 17px;
                line-height: 20px;
              }
            }
        }
        .vue-treeselect__menu-container{
          z-index: 999999;
        }
        .vue-treeselect--single .vue-treeselect__input {
          padding-left: 37px;
          margin-top: -8px;
        }
        .closeAddUserModal{
          margin-top: 37px;
          margin-right: 33px;
          cursor: pointer;  
        }

        .vaccine-and-pcr-details{
          padding-right: 38px;
          padding-left: 38px;

          .select-type {
            margin-bottom: 47px;
          }

          .vaccine-radio{
            margin-left: 12px;
          }

          .pcr-radio{
            margin-left: 17px;
          }

          .custom-radio {
            margin-bottom: 31px;
            label.custom-control-label {
              position: relative;
              padding-left:20px;
              font-family: 'Lato';
              font-style: normal;
              font-weight: 400;
              font-size: 16px;
              line-height: 17px;
              /* identical to box height, or 106% */
              letter-spacing: 0.25px;
              /* #606060 */
              color: rgba(96, 96, 96, 0.87);
              opacity: 0.8;
              padding-top: 3px;
            }
            .custom-control-input:checked ~ .custom-control-label{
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
            .custom-control-input:checked ~ .custom-control-label::before {
              color: #fff;
              width: 20px;
              height: 20px;
              border-color: #000000!important;
              background: #000000!important;
              opacity: 0.3;
            }
            .custom-control-input ~ .custom-control-label::before {
              color: #fff;
              width: 20px;
              height: 20px;
              border-color: #000000!important;
              background: #000000!important;
              opacity: 0.3;
            }
            .custom-control-input:checked ~ .custom-control-label::after {
              background-image: none;
              background: #103F5E!important;
              width: 12px;
              height: 12px;
              border-radius: 50%;
              position: absolute;
              top: 6px;
              left: -20px;
            }
            .custom-control-input:checked ~ .custom-control-label::before {
              color: #fff;
              width: 20px;
              height: 20px;
              border-color: #000000!important;
              background: #000000!important;
              opacity: 0.3;
            }

          }
        }
        .documents {
          width: 415px !important;
          margin: 0px auto 32px auto;
          label {
            margin: 0px auto 30px 10px;
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 19px;

            color: #939393;
          }
          .multiselect__tags {
            height: 55px !important;
            background: #f2f2f2 !important;
            border-radius: 4px !important;
            border: none !important;
            span.multiselect__placeholder {
              background: transparent !important;
              margin-top: 10px !important;
              font-weight: 700 !important;
              font-size: 16px !important;
              line-height: 17px;
              margin-left: 10px;
              letter-spacing: 0.25px;

              color: #787878 !important;

              opacity: 0.8;
            }

            .multiselect__input {
              background: transparent !important;
            }
          }
        }
        .document-details {
          margin: 0px auto 35px auto;
          font-family: "Lato";
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 20px;
          width: 248px;

          letter-spacing: 0.25px;

          color: #666666;
        }
        .vaccine-pcrradio {
          width: 225px;
          margin-left: 54px;
          margin-bottom: 35px;
          label.custom-control-label {
            padding-left: 20px;
          }
          .pcr-radio.custom-control.custom-radio {
            margin-left: 56px;
          }
        } 
        .vaccine-inputs-wrapper {
          width: 415px;
          margin: auto;
          input#name {
            height: 55px;
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;

            position: relative;
            letter-spacing: 0.25px;

            color: rgba(0, 0, 0, 0.87);

            opacity: 0.8;
            transition: 0.6s;
            background: #f2f2f2;
            border-radius: 4px;
            border: none;
          }
          input#name::placeholder {
            font-family: "Lato";
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 17px;
            // padding-left: 15px;
            // padding-top: 15px;
            letter-spacing: 0.25px;

            color: rgba(96, 96, 96, 0.87);

            opacity: 0.8;
          }
          input#name:focus::placeholder {
            top: 4px !important;
            font-family: "Lato";
            font-style: normal;
            font-weight: 700 !important;
            font-size: 12px !important;
            line-height: 17px !important;
            position: absolute !important;
            letter-spacing: 0.25px !important;

            color: #103f5e !important;

            opacity: 0.8;
          }
          input#number {
            height: 55px;
            background: #f2f2f2;
            border-radius: 4px;
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            position: relative;

            letter-spacing: 0.25px;

            color: rgba(0, 0, 0, 0.87);

            opacity: 0.8;
            border: none;
          }
          input#number::placeholder {
            font-family: "Lato";
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 17px;
            position: absolute;
            cursor: text;
            top: 15px;
            transition: transform 0.3s ease;

            letter-spacing: 0.25px;

            color: rgba(96, 96, 96, 0.87);

            opacity: 0.8;
          }
          input#number:focus::placeholder {
            top: 4px !important;
            font-family: "Lato";
            font-style: normal;
            font-weight: 700 !important;
            font-size: 12px !important;
            line-height: 17px !important;

            letter-spacing: 0.25px !important;

            color: #103f5e !important;

            opacity: 0.8;
          }
          input.mx-input {
            height: 55px !important;
            background: #f2f2f2 !important;
            border-radius: 4px;
            border: none !important;
            padding-left: 20px !important;
            padding-bottom: 5px !important;
            font-family: 'Lato';
            font-style: normal;
            font-weight: 700 !important;
            font-size: 16px !important;
            line-height: 17px !important;
            letter-spacing: 0.25px;
            color: rgba(0, 0, 0, 0.87) !important;
            opacity: 0.8;
          }
          div#date {
            width: 200px !important;
            margin-right: 15px;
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
            //focus
          }
          div#expire_date {
            width: 200px !important;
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

          .protocols-multiselect {
            margin-bottom: 15px;
          }
        }

        .mb-14{
          margin-bottom: 14px !important;
        }

        .multiselect__tags {
            height: 55px !important;
            background: #f2f2f2 !important;
            border-radius: 4px !important;
            border: none !important;
            span.multiselect__placeholder {
              background: transparent !important;
              margin-top: 10px !important;
              font-weight: 700 !important;
              font-size: 16px !important;
              line-height: 17px;
              margin-left: 10px;
              letter-spacing: 0.25px;
              color: #787878 !important;
              opacity: 0.8;
            }
            span.multiselect__single {
              background: transparent !important;
              /* height: 48px; */
              /* width: 300px; */
              font-family: "Lato";
              font-style: normal;
              font-weight: 700 !important;
              font-size: 16px !important;
              line-height: 17px !important;
              letter-spacing: 0.25px !important;
              color: rgba(0, 0, 0, 0.87) !important;
              opacity: 0.8;
              margin-top: 20px !important;
              margin-left: 8px !important;
            }
            .multiselect__input {
              background: transparent !important;
            }
          }

        .pcr-inputs-wrapperr {
          input.mx-input {
            height: 55px !important;
            background: #f2f2f2 !important;
            border-radius: 4px;
            border: none !important;
            padding-left: 20px !important;
            padding-bottom: 5px !important;
            font-family: 'Lato';
            font-style: normal;
            font-weight: 700 !important;
            font-size: 16px !important;
            line-height: 17px !important;
            letter-spacing: 0.25px;
            color: rgba(0, 0, 0, 0.87) !important;
            opacity: 0.8;
          }
          input.mx-input::placeholder {
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            letter-spacing: 0.25px;
            // margin-left: 20px;
            // padding-left: 10px;
            color: #787878;
          }
          i.mx-icon-calendar {
            margin-right: 10px;
          }
        }

        .remove-file-icon{
          position:absolute;
          z-index: 5;
          width:51px;
          height:39px; 
          border-radius: 5px;
          bottom:6px;
          left:143px;
          opacity:0;
          color:#ffffff      
        }
        .remove-file-icon:hover{
          background-color: #666666;
          opacity: 0.8 !important;
          display: block;
          cursor: pointer;
        }

        .remove-btn {
          position: relative;
          bottom: 40px;
          left: 20%;
          width: 68px;
          height: 25px;
          border: none;
          color: #fff;
          font-family: "Lato";
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 17px;
          text-align: center;
          color: #ffffff;
          border-radius: 16px;
          background: #f46a6a;
        }

        .file-validation{
          border: red solid 1px;
        }


        .paperclip-icon{
          position:relative;
          margin-right:16px;
        }

        .file-note-text{
          font-family:'Lato' ;
          font-size:14px;
          line-height:22.5px ;
          letter-spacing:0.25px;
          color:#939393;
          font-weight: 400;
          max-width:200px;
          padding-left:15px;
          padding-right:15px;
          b{
            font-weight:700;
          }
        }
        .file-err-text{
          font-family:'Lato';
          font-size:14px;
          line-height:22.5px ;
          letter-spacing:0.25px;
          font-weight:600;
          color:#F46A6A;
          // max-width:0px;
          padding-left:0px;
          padding-right:0px;
        }
        .pcr-datepicker{
          width:200px !important;
        }

        .file-label-img-selected{
          color:#3D637C !important;
        }

        .file-label {
          color: #787878;
          font-weight: 700;
          font-size: 16px;
          line-height: 17px;
          letter-spacing: 0.25px;
          min-width: 150px;
          margin-left: 14px;
          margin-bottom: 15px;
        }

        .upload-btn {
          background-color: #f2f2f2;
          color: #000000;
          width: 200px;
          height: 55px;
          border-radius: 4px;
          border: 0;
        }

        .img-bg {
          position:absolute;
          z-index: 4;
          width:50.5px;
          height:38.4px; 
          border-radius: 5px !important;
          bottom:7px;
          left:143px;
          border:0px
        }

        textarea::placeholder {
          font-family: 'Lato';
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 17px;
          margin-top: 46px;
          letter-spacing: 0.25px;
          letter-spacing: 0.25px;
          color: rgba(96, 96, 96, 0.87);

          opacity: 0.8;
        }

        textarea {
          width : 415px;
          height : 100px;
          border: none;
          margin: 0px auto 14px auto;
          margin-bottom: 9px;
          resize: none;
          font-family: "Lato";
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 22px;
          letter-spacing: 0.25px;
          color: rgba(0, 0, 0, 0.87)!important;
          opacity: 0.8; 
          background: #F2F2F2;
          border-radius: 4px;
          padding-left: 20px !important;
          padding-top: 26px !important;
        }

        .action-btns{
          .add-document-btn {
            width: 415px;
            margin-top: 28px;
            margin-bottom: 38px;
            border-radius: 22px;
            background-color: #103f5e;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            color: #ffffff;
            height: 44px;
          }
          .add-document-btn:disabled {
            cursor: not-allowed;
            opacity: 0.65;
          }
        }
        .add-document-label ,.add-document-date-label{
          position: absolute;
          margin-left: 20px;
          margin-top: 9px;
          z-index: 2;
          color: #103f5e;
          font-size: 12px;
          opacity: 0.8;
          font-family: "Lato";
          font-weight: 700;
          font-style: normal;
          line-height: 17px;
          letter-spacing: 0.25px;
          opacity:0.8;
        }
        .add-document-date-label{
          margin-top: 5px;
        }
        .add-document-notes{
          font-family: 'Lato';
          font-size: 16px;
          font-weight: 700;
          line-height: 17px;
          letter-spacing: 0.25px;
          opacity: 0.8;
        }
        .remove-padding{
          padding-top:12px !important;
        }
      }
    }
  }

label#vehicleRegistration__BV_label_ {
  white-space: pre-wrap;
}

#fileInput {
  display: none;
}
.upload-icon {
  cursor: pointer;
  font-size: 2.1rem;
  color: #4a4a4a;
  margin-left: 0.8rem;
  transition: 0.5s;
  &:hover {
    color: #103f5e;
  }
}
.spinner-grow {
  width: 5.8rem;
  height: 5.8rem;
}
.change-text {
  text-decoration: underline !important;
  color: #50a5f1;
}
.delete-icon {
  font-size: 1.3rem;
  margin-left: 8px;
  cursor: pointer;
}
.system-user-text {
  margin-bottom: 0;
  margin-right: 5px;
  font-weight: bold;
}
.user-types-select {
  z-index: 1100;
}
.user-roles {
  z-index: 999;
}

      .img-bg {
        width: 383px;
        height: 107px;
        border: none;
        background: #000000;
        opacity: 0.45;
        border-radius: 18px;
        position: relative;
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

      .userImage{
        border-radius: 50% !important;
        width: 106px !important;
        height: 106px !important;
        opacity: 0.45 !important;
      }

      .remove-user-image-btn {
        // position:absolute; 
        top:175px; 
        left:45%;
        width:68px;
        height:25px;
        border: none;
        color: #fff;
        font-family: 'Lato';
        font-style: normal;
        font-weight: 600;
        font-size: 16px;
        line-height: 17px;
        /* identical to box height */

        text-align: center;

        color: #F46A6A;
        z-index: 5 !important;
        margin-top: 9px !important;
        letter-spacing: 0.25px;
      }

      .user-camera{
        position: absolute;
        left: 40% !important;
        top: 35% !important;
        color: #FFFFFF !important;
        opacity: 0.65!important;
        font-size: 25px;
      }

      .no-user-camera{
        position: absolute;
        left: 40% !important;
        top: 35% !important;
        color: #8C8C8C !important;
        opacity: 0.65!important;
        font-size: 25px;
      }

      .user-image-message{
        width: 304px;
        font-family: 'Lato';
        font-style: normal;
        font-weight: 700;
        font-size: 12px;
        line-height: 17px;
        margin-left: 30px;
        /* or 142% */

        text-align: center;
        letter-spacing: 0.25px;

        /* #939393 */

        color: #939393;

        opacity: 0.8;
      }

      .header-close {
        font-size: 24px !important;
        font-weight: bold !important;
        background-color: transparent;
        border: none;
    }

    .header-close:active {
        outline: none;
    }
      

      .user-avatar{
        margin-left: 30%;
      }
</style>
