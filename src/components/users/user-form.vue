<template>
  <div class="vaccine-details">
    <div class="d-flex modal-title-head">        
      <div  :class="image.url ? 'withImage': 'title-head'">
        <p style="text-align:center" v-html="update ? 'Edit User' : 'Add User'" />
      </div>
      <svg class="closeAddUserModal"  @click="setResetModal" width="22"
        height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"> 
          <path d="M11 0C4.91333 0 0 4.91333 0 11C0 17.0867 4.91333 22 11 22C17.0867 22 22 17.0867 22 11C22 4.91333 17.0867 0 11 0ZM16.5978 14.7156C17.1111 15.2289 17.1111 16.06 16.5978 16.5733C16.3289 16.8422 16.0111 16.9644 15.6689 16.9644C15.3267 16.9644 14.9844 16.8422 14.74 16.5733L11.0733 12.9067L7.38222 16.5733C7.11333 16.8422 6.79556 16.9644 6.45333 16.9644C6.11111 16.9644 5.76889 16.8422 5.52444 16.5733C5.01111 16.06 5.01111 15.2289 5.52444 14.7156L9.21556 11.0244L5.52444 7.35778C5.01111 6.84444 5.01111 6.01333 5.52444 5.5C6.03778 4.98667 6.86889 4.98667 7.38222 5.5L11.0733 9.19111L14.7644 5.5C15.2778 4.98667 16.1089 4.98667 16.6222 5.5C17.1356 6.01333 17.1356 6.84444 16.6222 7.35778L12.9311 11.0489L16.5978 14.7156Z" 
          fill="#F46A6A"/>
      </svg>
    </div>
    
    <!-- user image  -->
    <div class="user-avatar text-center" v-if="!isDefaultUser">
      <button v-if="!image.url" type="button" @click="pickImage" class="camera-BG text-center" :class="{ 'red-border' : imageError }">
        <b-form-file accept="image/*" id="imagePicker" ref="userImageRef" class="d-none"></b-form-file>
        <span class="d-block"><i class="mdi mdi-camera no-user-camera"></i></span>
      </button>
      <div v-if="image.url">
        <img :src="image.url" class="hasImage userImage"/>
        <div class="img-bg__cover"></div>
          <!-- <b-form-file accept="image/*" id="imagePicker" class="d-none"/> -->
          <span class="d-block text-center">
            <i type="button" @click="removeUserImage()" class="remove-user-image-btn">Remove</i>
          </span>
      </div>
    </div>

    <div class="personal-user-informatoin">
      <div class="default-user" >
        <div class="form-group m-d-gruop">
          <b-form-input id="firstName" v-model="form.user.first_name" type="text" maxlength="30" required @input="checkDuplicationData('first_name')" />
          <label for="firstName">First Name <svg width="6" height="7" style="margin-left:4px;margin-top:-6px;" viewBox="0 0 6 7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path opacity="0.8" d="M2.295 6.0265V4.556C2.295 4.44267 2.30067 4.32933 2.312 4.216C2.329 4.097 2.3545 3.98933 2.3885 3.893C2.31483 3.97233 2.23267 4.04317 2.142 4.1055C2.05133 4.16783 1.955 4.23017 1.853 4.2925L0.612 5.015L0 4.0035L1.241 3.281C1.34867 3.21867 1.45633 3.16483 1.564 3.1195C1.67167 3.07417 1.78217 3.04017 1.8955 3.0175C1.78217 2.99483 1.67167 2.96083 1.564 2.9155C1.45633 2.8645 1.34867 2.80783 1.241 2.7455L0 2.006L0.612 0.985999L1.853 1.734C1.955 1.79633 2.05133 1.8615 2.142 1.9295C2.23833 1.99183 2.32333 2.06267 2.397 2.142C2.329 1.94933 2.295 1.73117 2.295 1.4875V0H3.536V1.4705C3.536 1.5895 3.5275 1.70567 3.5105 1.819C3.49917 1.93233 3.4765 2.04 3.4425 2.142C3.51617 2.06267 3.59833 1.99183 3.689 1.9295C3.77967 1.8615 3.876 1.79633 3.978 1.734L5.219 1.003L5.831 2.023L4.59 2.7455C4.47667 2.80783 4.36617 2.86167 4.2585 2.907C4.15083 2.95233 4.04033 2.98633 3.927 3.009C4.04033 3.03167 4.15083 3.0685 4.2585 3.1195C4.37183 3.16483 4.48233 3.21867 4.59 3.281L5.831 4.0205L5.219 5.032L3.978 4.2925C3.87033 4.23017 3.77117 4.16783 3.6805 4.1055C3.58983 4.0375 3.50483 3.96383 3.4255 3.8845C3.49917 4.08283 3.536 4.301 3.536 4.539V6.0265H2.295Z" fill="#E61414"/>
            </svg>
          </label>
        </div>

        <div class="form-group m-d-gruop">
          <b-form-input id="lastName" v-model="form.user.last_name" type="text" maxlength="30" required @input="checkDuplicationData('last_name')" />
          <label for="lastName">Last Name <svg width="6" height="7" style="margin-left:4px;margin-top:-6px;" viewBox="0 0 6 7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path opacity="0.8" d="M2.295 6.0265V4.556C2.295 4.44267 2.30067 4.32933 2.312 4.216C2.329 4.097 2.3545 3.98933 2.3885 3.893C2.31483 3.97233 2.23267 4.04317 2.142 4.1055C2.05133 4.16783 1.955 4.23017 1.853 4.2925L0.612 5.015L0 4.0035L1.241 3.281C1.34867 3.21867 1.45633 3.16483 1.564 3.1195C1.67167 3.07417 1.78217 3.04017 1.8955 3.0175C1.78217 2.99483 1.67167 2.96083 1.564 2.9155C1.45633 2.8645 1.34867 2.80783 1.241 2.7455L0 2.006L0.612 0.985999L1.853 1.734C1.955 1.79633 2.05133 1.8615 2.142 1.9295C2.23833 1.99183 2.32333 2.06267 2.397 2.142C2.329 1.94933 2.295 1.73117 2.295 1.4875V0H3.536V1.4705C3.536 1.5895 3.5275 1.70567 3.5105 1.819C3.49917 1.93233 3.4765 2.04 3.4425 2.142C3.51617 2.06267 3.59833 1.99183 3.689 1.9295C3.77967 1.8615 3.876 1.79633 3.978 1.734L5.219 1.003L5.831 2.023L4.59 2.7455C4.47667 2.80783 4.36617 2.86167 4.2585 2.907C4.15083 2.95233 4.04033 2.98633 3.927 3.009C4.04033 3.03167 4.15083 3.0685 4.2585 3.1195C4.37183 3.16483 4.48233 3.21867 4.59 3.281L5.831 4.0205L5.219 5.032L3.978 4.2925C3.87033 4.23017 3.77117 4.16783 3.6805 4.1055C3.58983 4.0375 3.50483 3.96383 3.4255 3.8845C3.49917 4.08283 3.536 4.301 3.536 4.539V6.0265H2.295Z" fill="#E61414"/>
            </svg>
          </label>
        </div>

      </div>
      <div v-if="form.user.system_user" class="systemUserHint">
        <hr>
        <p class="rfid-notes"> Add Email Address or Phone Number</p>
      </div>

      <div v-if="!isDefaultUser" class="all-user-data">
        <!-- email   -->
          <div class="form-group m-d-gruop" :class="emailErrorMessage  ? 'is-invalid' : ''">
            <b-form-input id="email" v-model="form.user.email" type="text"  required @input="checkDuplicationData('email')"/>
            <div class="spinner-border phone-email-loader" role="status" v-if="emailLoading"></div>
            <label for="email">Email Address</label>
          </div>
          <p v-if="emailErrorMessage" class="error-message">Email address already exists, register with a different one.</p>
          <p v-if="validEmailMessage" class="error-message">Email must be a valid email.</p>

          <div v-if="update && currentPhone">
            <div class="d-flex">
              <div class="form-group m-d-gruop generate-user-id" >
                <b-form-input id="phoneNumber" v-model="form.user.phone" type="phone" disabled required/>
                <label for="phoneNumber">Phone Number</label>
              </div>
              <button @click="onChangeToUpdatePhone"  pill class=" generate-user-id-btn" >Change</button>
            </div>
          </div>

          <div v-else class="phone-input-wrapper">
              <VueCountryCode class="code-input" :disabledFetchingCountry="false" @onSelect="onSelectUserCountryCode" 
              :enabledCountryCode="true" :preferredCountries="['GB', 'US', 'CN']" :class="phoneErrorMessage  ? 'is-invalid' : ''"/>
              <div class="form-group m-d-gruop " :class="phoneErrorMessage  ? 'is-invalid' : ''">
                <b-form-input id="phoneNumber" v-model="userPhone" type="number" required @input="checkDuplicationData('phone')"/>
                <div class="spinner-border phone-email-loader" role="status" v-if="phoneLoading"></div>
                <label for="phoneNumber">Phone Number</label>
              </div>
          </div>
          <p v-if="phoneErrorMessage" class="error-message">Phone number already exists, register with a different one.</p>

        <div class="userTypes-users">
          <svg  class="highZIndex" data-v-360da7f5="" width="15" height="15" viewBox="0 0 15 15" 
          fill="none" xmlns="http://www.w3.org/2000/svg" style="position: absolute;margin: 20px 20px;">
            <path data-v-360da7f5="" d="M13.7467 15C14.0674 15 14.3884 14.8777 14.6329 14.6328C15.1224 14.1435 15.1224 13.3498 14.6329 12.8603L11.586 9.8135C13.2154 7.3595 12.9497 4.00983 10.7883 1.8485C8.32362 -0.616167 4.31323 -0.616167 1.84853 1.8485C-0.616175 4.31317 -0.616175 8.3235 1.84853 10.7883C3.08088 12.0207 4.69973 12.6368 6.31842 12.6368C7.53877 12.6368 8.75879 12.2863 9.81364 11.586L12.8605 14.6328C13.105 14.8777 13.4259 15 13.7467 15ZM3.40305 9.23367C1.79569 7.62633 1.79569 5.01083 3.40305 3.4035C4.20673 2.59983 5.26257 2.19783 6.31825 2.19783C7.37394 2.19783 8.42978 2.59967 9.23363 3.4035C10.841 5.01083 10.841 7.62633 9.23363 9.23367C7.62611 10.841 5.01057 10.841 3.40305 9.23367Z" fill="#787878"/>
          </svg>
          <span class="selections-label" style="margin-left:50px"  v-if="form.user.user_type_id || showUserTypeLabel"> User Type<svg width="6" height="7" style="margin-left:4px;margin-top:-6px;" viewBox="0 0 6 7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path opacity="0.8" d="M2.295 6.0265V4.556C2.295 4.44267 2.30067 4.32933 2.312 4.216C2.329 4.097 2.3545 3.98933 2.3885 3.893C2.31483 3.97233 2.23267 4.04317 2.142 4.1055C2.05133 4.16783 1.955 4.23017 1.853 4.2925L0.612 5.015L0 4.0035L1.241 3.281C1.34867 3.21867 1.45633 3.16483 1.564 3.1195C1.67167 3.07417 1.78217 3.04017 1.8955 3.0175C1.78217 2.99483 1.67167 2.96083 1.564 2.9155C1.45633 2.8645 1.34867 2.80783 1.241 2.7455L0 2.006L0.612 0.985999L1.853 1.734C1.955 1.79633 2.05133 1.8615 2.142 1.9295C2.23833 1.99183 2.32333 2.06267 2.397 2.142C2.329 1.94933 2.295 1.73117 2.295 1.4875V0H3.536V1.4705C3.536 1.5895 3.5275 1.70567 3.5105 1.819C3.49917 1.93233 3.4765 2.04 3.4425 2.142C3.51617 2.06267 3.59833 1.99183 3.689 1.9295C3.77967 1.8615 3.876 1.79633 3.978 1.734L5.219 1.003L5.831 2.023L4.59 2.7455C4.47667 2.80783 4.36617 2.86167 4.2585 2.907C4.15083 2.95233 4.04033 2.98633 3.927 3.009C4.04033 3.03167 4.15083 3.0685 4.2585 3.1195C4.37183 3.16483 4.48233 3.21867 4.59 3.281L5.831 4.0205L5.219 5.032L3.978 4.2925C3.87033 4.23017 3.77117 4.16783 3.6805 4.1055C3.58983 4.0375 3.50483 3.96383 3.4255 3.8845C3.49917 4.08283 3.536 4.301 3.536 4.539V6.0265H2.295Z" fill="#E61414"/>
            </svg>
          </span>
          <treeselect :clearOnSelect="true" class="userTypeTreeSelect" :disabled="!userTypes.length" :options="userTypes" v-model="form.user.user_type_id" @search-change="searchWithUserType" @select="enableSaveButton()"
          :default-expand-level="0" placeholder="User Type"/>
        </div>

        <div class="d-flex">
          <div class="form-group m-d-gruop generate-user-id" :class="userIdErrorMessage  ? 'is-invalid' : ''">
            <b-form-input id="userId" v-model="form.user.user_user_id" type="text" required @input="checkDuplicationData('user_user_id')"/>
            <div class="spinner-border phone-email-loader" role="status" v-if="userIdLoading"></div>

            <label for="userId">ID<svg width="6" height="7" viewBox="0 0 6 7" fill="none" style="margin-left:4px;margin-top:-6px;" xmlns="http://www.w3.org/2000/svg">
              <path opacity="0.8" d="M2.295 6.0265V4.556C2.295 4.44267 2.30067 4.32933 2.312 4.216C2.329 4.097 2.3545 3.98933 2.3885 3.893C2.31483 3.97233 2.23267 4.04317 2.142 4.1055C2.05133 4.16783 1.955 4.23017 1.853 4.2925L0.612 5.015L0 4.0035L1.241 3.281C1.34867 3.21867 1.45633 3.16483 1.564 3.1195C1.67167 3.07417 1.78217 3.04017 1.8955 3.0175C1.78217 2.99483 1.67167 2.96083 1.564 2.9155C1.45633 2.8645 1.34867 2.80783 1.241 2.7455L0 2.006L0.612 0.985999L1.853 1.734C1.955 1.79633 2.05133 1.8615 2.142 1.9295C2.23833 1.99183 2.32333 2.06267 2.397 2.142C2.329 1.94933 2.295 1.73117 2.295 1.4875V0H3.536V1.4705C3.536 1.5895 3.5275 1.70567 3.5105 1.819C3.49917 1.93233 3.4765 2.04 3.4425 2.142C3.51617 2.06267 3.59833 1.99183 3.689 1.9295C3.77967 1.8615 3.876 1.79633 3.978 1.734L5.219 1.003L5.831 2.023L4.59 2.7455C4.47667 2.80783 4.36617 2.86167 4.2585 2.907C4.15083 2.95233 4.04033 2.98633 3.927 3.009C4.04033 3.03167 4.15083 3.0685 4.2585 3.1195C4.37183 3.16483 4.48233 3.21867 4.59 3.281L5.831 4.0205L5.219 5.032L3.978 4.2925C3.87033 4.23017 3.77117 4.16783 3.6805 4.1055C3.58983 4.0375 3.50483 3.96383 3.4255 3.8845C3.49917 4.08283 3.536 4.301 3.536 4.539V6.0265H2.295Z" fill="#E61414"/>
              </svg>
              </label>
          </div>
          <button :disabled="form.user.user_user_id && duplicateUserIdGenerated ? true : false" @click="generateUserID"  pill class=" generate-user-id-btn" > Generate </button>
        </div>
        <p v-if="userIdErrorMessage" class="error-message">ID already exists, register with a different one.</p>

        <div class="mb-14">
          <div class="rfid-tag d-flex" :class="rfidsLoading ? 'activeLoader' :''">
            <span v-if="form.user.rfidArr && form.user.rfidArr.length > 0" class="selections-label">RFID</span>
            <multiselect id="rfid-tag" class="rfid-tags" v-model="form.user.rfidArr" :options="[]" :placeholder=" 
            !form.user.rfidArr || form.user.rfidArr.length == 0 ? 'RFID' : '' " :show-labels="false" :taggable="true" @remove="removeTag" @tag="addTag" multiple />
            <div class="spinner-border " style="margin-left: -40px;" role="status" v-if="rfidsLoading"></div>
          </div>
          <p class="rfid-notes" style="margin-left:21px!important;width:375px"> Note: RFID must be unique and any duplicate value won’t be submitted.</p>
        </div>

        <div class="form-group m-d-gruop">
          <b-form-input id="companyName" v-model="form.user.company_name" type="text" maxlength="30" required @input="checkDuplicationData('company_name')"/>
          <label for="companyName">Company Name</label>
        </div>

        <div class="form-group m-d-gruop">
          <b-form-input id="vehicleRegistration" v-model="form.user.vehicle_registration" type="text" maxlength="30" required @input="checkDuplicationData('vehicle_registration')"/>
          <label for="vehicleRegistration">Vehicle Registration</label>
        </div>
          
        <div class="mb-14" v-if="!isDefaultUser">
          <div class="label-tag d-flex" :class="rfidsLoading ? 'activeLoader' :''">
            <span v-if="form.user.labelArr && form.user.labelArr.length > 0" class="selections-label">Label</span>
            <multiselect
              id="rfid-tag-add" class="rfid-tags-add"
              v-model="form.user.labelArr"
              :options="allLabelsArr"
              :placeholder=" 
              !form.user.labelArr || form.user.labelArr.length == 0 ? 'Label' : '' "
              :show-labels="false"
              :taggable="true"
              @tag="addLabelTag"
              @remove="checkOnUpdate = false"
              multiple
              :allowEmpty="true"
            >
            </multiselect>
          </div>
        </div>

        <!-- <div v-if="update && form.user.system_user" :class="form.user.id == userDetails.user_id ? 'activeLoader' : ''">
          <span v-if="form.user.role_id && openAndCloseUserRoleList" class="selections-label">User Role</span>
          <multiselect id="userRole" class="custom-multi-select user-roles" v-model="form.user.role_id" :options="getUserRoles"
              placeholder="User Role" :show-labels="false" label="name" :allowEmpty="false" @open="openUserRoleList()" @select="enableSaveButton()"
              @close="closeUserRoleList()"
              :disabled="form.user.id == userDetails.user_id ? true : false"
          />
        </div> -->

      </div>
    </div>
    <div class="action-btns">
      <button @click="onSubmit()" :disabled="!form.user.first_name || !form.user.last_name || !form.user.user_type_id || submitted || checkRfid || validEmailMessage || checkOnUpdate
      || !form.user.user_user_id || phoneErrorMessage || emailErrorMessage || userIdErrorMessage || rfidMessage ? true : form.user.system_user == 1 && (!form.user.email && !form.user.phone) ? true : false" type="submit" class="add-document-btn btn btn-primary" size="lg">{{ actionText }}</button>
    </div>
  </div>
</template>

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
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
  name: "UserForm",
  // props: {
  //   data: {
  //     type: Object,
  //     required: false,
  //   },
  // },
  components: { VueCountryCode, Treeselect, Multiselect },
  props : ['data', 'cropImageData', 'allLabels'],
  data() {
    return {
      allLabelsArr: [],
      form: {
        user: {
          id: null,
          first_name: '',
          last_name: '',
          email: '',
          phone: '',
          image: '',
          is_image_changed : false,
          user_type_id: null,
          rfid_number: '',
          user_user_id: '',
          system_user: false,
          department_id: '',
          role_id: null,
          is_revoked: false,
          company_name: '',
          vehicle_registration: '',
          current_entity : {},
          rfidArr : [],
          rf_ids : [],
          labelArr : [],
        },
        entity: {
          entity_id: null,
        },
      },
      actionText : 'ADD',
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
      emailErrorMessage : false,
      phoneErrorMessage : false,
      userIdErrorMessage : false,
      rfidErrorMessage : false,
      phoneLoading : false,
      emailLoading : false,
      userIdLoading : false,
      rfidsLoading : false,
      openAndCloseUserRoleList : true,
      rfidMessage : false,
      checkRfid: false,
      duplicateUserIdGenerated: false,
      validEmailMessage : false,
      checkOnUpdate : false,
      showUserTypeLabel : false,
      regEmail : /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,24}))$/,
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
    cropImageData(file){

      console.log('fileeeee',file);

      if(file){
        this.imageError = false;
        this.image.width = '';
        this.image.height = '';
        this.image.url = '';
        
        // if (!file || file.type.indexOf("image/") !== 0) return this.imageError = true ;
        if ( file.width < 200 || file.height <  45 || file.size > 2097152) return this.imageError = true ;

        this.image.size = file.size;
        this.image.width = file.width;
        this.image.height = file.height;
        this.image.url = file.cropedImage;
        // console.log('this.image',this.image);
        this.form.user.image = file.blobFile;
        this.form.user.is_image_changed = true;
        // console.log('this.form.user.image', this.form.user.image);
      }

    },
  },
  async mounted() {
    this.fetchUserRoles();
    this.fetchDepartments();
    Object.keys(this.$route.params).length > 1
      ? (this.form.user.user_type_id = this.$route.params)
      : "";
    this.allLabelsArr = this.allLabels.map(item => {
      return item.name
    });
    this.updateUserInformation();
  },
  methods: {
    ...mapActions("authfack", ["fetchuserDetails"]),
    ...mapActions("users", [
      "createUser",
      "updateUserAction",
      "fetchUserRoles",
      "fetchDepartments",
      "addLabel"
    ]),
    ...mapActions("userType", ["fetchAllUserType", "fetchAllParentsUserType"]),
    // ...mapActions("entity", ["fetchCropImageData"]),
    ...mapActions("visit", ["fetchUsersByEmailOrPhone"]),
    // dataURLtoFile(dataUrl, fileName) {
    //   let arr = dataUrl.split(","),
    //     mime = arr[0].match(/:(.*?);/)[1],
    //     bstr = atob(arr[1]),
    //     n = bstr.length,
    //     u8arr = new Uint8Array(n);
    //   while (n--) {
    //     u8arr[n] = bstr.charCodeAt(n);
    //   }
    //   return new File([u8arr], fileName, { type: mime });
    // },
    // setImage (output) {
    //   if (
    //     output.info.orgWidth < 250 ||
    //     output.info.orgWidth > 4096 ||
    //     output.info.orgHeight < 300 ||
    //     output.info.orgHeight > 2688
    //   ) {
    //     this.imgMinSizeErr = true;
    //   } else {
    //     this.imgMinSizeErr = false;
    //     this.hasImage = true;
    //     const obj = this.dataURLtoFile(output.dataUrl, output.info.name);
    //     this.form.user.image = obj;
    //   }
    // },
    // startImageResize() {
    //   this.imgSpinner = true;
    // },
    // endImageResize() {
    //   this.imgSpinner = false;
    // },
    addLabelTag(newTag) {
      this.checkOnUpdate = false;
      const labelExist = this.form.user.labelArr.find(label => label == newTag);
      if (!labelExist) {
        this.form.user.labelArr.push(newTag);
      }
    },
    updateUserInformation() {
      if (this.getModalInfo && Object.keys(this.getModalInfo).length) {
        console.log("update", this.getModalInfo);
        let entity = store.getters["authfack/currentEntity"];
        const user = this.form.user;
        const image = this.image;
        const userData = this.getModalInfo;
        user.current_entity = userData.current_entity;
        let rf_ids = [];
        if(user.current_entity){
          this.update = true;
          user.user_type_id = userData.current_entity.user_type_id;
          user.phone = userData.phone;
          user.role_id = userData.current_entity.role;
          user.id = userData.current_entity.user_id;
          user.is_revoked = userData.current_entity.is_revoked == 0 || userData.current_entity.is_revoked == 3  ? true : false
          this.hasPassword = userData.current_entity && userData.current_entity.hasPassword;
          
          // console.log('user.current_entity', user.current_entity);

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
          this.actionText = 'SAVE CHANGES';
          this.checkOnUpdate = true;

          if(userData.backup){
            this.checkOnUpdate = false;
          }

          user.rf_ids = userData.rf_ids;
          
          if(userData.rf_ids.length){
            userData.rf_ids.map((obj)=>{
              rf_ids.push(obj.mapping_value)
            });
          }

        }else{
          user.user_type_id = userData.user_type;
          user.phone = userData.phone;
          user.role_id = userData.role_id;

          rf_ids = userData.rfidArr;

          if(userData.image){
            user.is_image_changed = true;
            user.image = userData.image;
            this.image.size = userData.size;
            this.image.height = userData.height;
            this.image.width = userData.width;
            this.image.url = userData.url;
          }

        }

        // console.log('rf_idsrf_ids',rf_ids);
        
        user.user_user_id = userData.user_user_id;
        if(userData.user_user_id){
          this.duplicateUserIdGenerated = true;
        }
        user.system_user = userData.system_user == 1 ? true : false;

        user.rfidArr = rf_ids;
        user.labelArr = [];
        userData.labels?.map(item => {
          const labelExist = this.allLabels.find(label => label.id == item.mapping_value);
          user.labelArr.push(labelExist.name);
        });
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
      let length = 8, charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", retVal = "";
      let i = 0, n = charset.length;
      for (; i < length; ++i) {
        retVal += charset.charAt(Math.floor(Math.random() * n));
      }
      this.form.user.user_user_id = "VP-" + retVal;
      this.checkDuplicationData('user_user_id');
    },
    async addTag(newTag) {
      // console.log("newTag", newTag);
      this.checkRfid = true;
      this.checkOnUpdate = false;
      if (newTag && !this.form.user.rfidArr?.includes(newTag) && !isNaN(newTag)) {
        this.rfidsLoading = true;
        this.rfidMessage = false;
        let formData = new FormData();
        formData.append('entity_id', this.currentEntity.id);
        formData.append('user_id', this.form.user.id ? this.form.user.id : '');
        formData.append('field', 'rfid_number');
        formData.append('value', newTag);
        await this.fetchUsersByEmailOrPhone(formData).then((data) => {
          if(data.data.available){
            this.form.user.rfidArr.push(newTag);
          }else{
            this.rfidMessage = true;
          }
          this.rfidsLoading = false;
        });
      }
      this.checkRfid = false;
    },
    checkDuplicationData(type){
      let value = '';
      this.checkOnUpdate = false;
      this.phoneLoading = false;
      this.emailLoading = false;
      this.userIdLoading = false;
      this.submitted = true;

      if(type == 'email'){
        this.validEmailMessage = false;
        this.emailLoading = true;
        this.emailErrorMessage  = false;
        value = this.form.user.email;
      }else if(type == 'phone'){
        this.phoneLoading = true;
        this.phoneErrorMessage  = false;
        value = this.userPhone ? this.userCountryCode + this.userPhone :'';
      }else if(type == 'user_user_id'){
        this.duplicateUserIdGenerated = true;
        this.userIdLoading = true;
        this.userIdErrorMessage  = false;
        value = this.form.user.user_user_id;
      }

      // console.log('value', value);

      if(type && value && value.length > 0){
        if(type == 'email'){
          let checkStringIsEmail = this.validateEmail(value);
          if(!checkStringIsEmail){
            this.validEmailMessage = true;
            this.emailLoading = false;
            return;
          }
        }
        let formData = new FormData();
        formData.append('entity_id', this.currentEntity.id);
        formData.append('user_id', this.form.user.id ? this.form.user.id : '');
        formData.append('field', type);
        formData.append('value', value);
        setTimeout( async () => { 
          await this.fetchUsersByEmailOrPhone(formData).then((data) => {
            if(!data.data.available){
                if(data.data.field == 'email'){
                  this.emailErrorMessage  = true;
                }else if(data.data.field == 'phone'){
                  this.phoneErrorMessage  = true;
                }if(data.data.field == 'user_user_id'){
                  this.duplicateUserIdGenerated = false;
                  this.userIdErrorMessage  = true;
                }
            }
            this.emailLoading = false;
            this.phoneLoading = false;
            this.userIdLoading = false;
            this.submitted = false;
          })
        },2000)
      }else{
        this.phoneLoading = false;
        this.emailLoading = false;
        this.userIdLoading = false;
        this.submitted = false;
      }
    },
    validateEmail(email) {
      let isEmailForm = false;
      if (this.regEmail.test(email)) {
          isEmailForm = true;
      }
      return isEmailForm;
    },
    enableSaveButton(){
      this.checkOnUpdate = false;
    },
    searchWithUserType(value){
      // console.log('value', value);
      this.showUserTypeLabel = false;
      if(value && value.length > 0){
        this.showUserTypeLabel = true;
      }
    },
    removeTag(){
      this.checkOnUpdate = false;
    },
    // onSubmit() {
    //   this.submitted = true;
    //   this.$v.$touch();
    //   this.$v.$error ? "" : 
    //   this.submission();
    // },
    async onSubmit() {
      this.submitted = true;
      const { createUser ,updateUserAction ,update } = this;
      const { entity_id } = this.form.entity;
      const {
        user_user_id,
        first_name,
        last_name,
        email,
        phone,
        image,
        // rfid_number,
        user_type_id,
        system_user,
        password,
        company_name,
        vehicle_registration,
        role_id,
        is_image_changed,
        rfidArr,
        labelArr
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

      if(rfidArr.length){
        for (let i = 0; i < rfidArr.length; i++) {
          formData.append("rfid_number[]", rfidArr[i]);            
        }
      }else{
        formData.append("rfid_number",'');
      }

      if (labelArr.length) {
        const promises = [];
        for (let i = 0; i < labelArr.length; i++) {
          const labelExist = this.allLabels.find(item => item.name == labelArr[i]);
          if (!labelExist) {
            const addLabelPromise = this.addLabel({ entity_id: this.currentEntity.id, name: labelArr[i] }).then(res => {
              formData.append("labels[]", res.data.id);  
            });
            promises.push(addLabelPromise);
          } else {
            formData.append("labels[]", labelExist.id);
          }
        }

        // Wait for all promises to complete before proceeding
        await Promise.all(promises);
      } else {
        formData.append("labels",'');
      }

      // (rfidArr.length || update) && formData.append("rfid_number", rfidArr.length > 0 ? rfidArr : '');
      formData.append("user_type_id", user_type_id ? user_type_id : '');
      formData.append("system_user", system_user == true ? 1 : 0);
      formData.append("role_id", role_id ? role_id.id : '');
      password && formData.append("password", password);
      // console.log("formData", formData, this.form.user);
      if(update){
        // console.log('updateupdate');
        updateUserAction({ id: this.data.id, user: formData }).then(() => {
          this.$emit('changeUserStatusOrDeleted', this.form.user);
        })
      }else{
        // console.log('notupdateupdate');
        createUser(formData).then(() => {
          this.$emit('changeUserStatusOrDeleted');
        });
      }
      // this.fetchCropImageData({});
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
        // rfid_number: this.form.user.rfid_number,
        rf_ids: this.form.user.rf_ids,
        rfidArr: this.form.user.rfidArr,
        labelArr: this.form.user.labelArr,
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
      this.checkOnUpdate = false;
      this.submitted = false;
      // setTimeout(()=>{
      //   this.$refs.userImageRef.value = [];
      // },100)
      // this.fetchCropImageData({});
    },
    setResetModal() {
      this.$bvModal.hide("add-edit-user");
    },
    openUserRoleList(){
      this.openAndCloseUserRoleList = false;
    },
    closeUserRoleList(){
      this.openAndCloseUserRoleList = true;

    },
  },
  beforeMount() {
    this.form.entity.entity_id = this.currentEntity.id;

    setTimeout(() => {
      const userTypePlaceHolder = document.querySelector(".userTypeTreeSelect .vue-treeselect__control .vue-treeselect__value-container .vue-treeselect__placeholder");
      if(userTypePlaceHolder) userTypePlaceHolder.innerHTML = 'User Type <svg width="6" height="7" style="margin-left:4px;margin-top:-6px;" viewBox="0 0 6 7" fill="none" xmlns="http://www.w3.org/2000/svg">'+
      '<path opacity="0.8" d="M2.295 6.0265V4.556C2.295 4.44267 2.30067 4.32933 2.312 4.216C2.329 4.097 2.3545 3.98933 2.3885 3.893C2.31483 3.97233 2.23267 4.04317 2.142 4.1055C2.05133 4.16783 1.955 4.23017 1.853 4.2925L0.612 5.015L0 4.0035L1.241 3.281C1.34867 3.21867 1.45633 3.16483 1.564 3.1195C1.67167 3.07417 1.78217 3.04017 1.8955 3.0175C1.78217 2.99483 1.67167 2.96083 1.564 2.9155C1.45633 2.8645 1.34867 2.80783 1.241 2.7455L0 2.006L0.612 0.985999L1.853 1.734C1.955 1.79633 2.05133 1.8615 2.142 1.9295C2.23833 1.99183 2.32333 2.06267 2.397 2.142C2.329 1.94933 2.295 1.73117 2.295 1.4875V0H3.536V1.4705C3.536 1.5895 3.5275 1.70567 3.5105 1.819C3.49917 1.93233 3.4765 2.04 3.4425 2.142C3.51617 2.06267 3.59833 1.99183 3.689 1.9295C3.77967 1.8615 3.876 1.79633 3.978 1.734L5.219 1.003L5.831 2.023L4.59 2.7455C4.47667 2.80783 4.36617 2.86167 4.2585 2.907C4.15083 2.95233 4.04033 2.98633 3.927 3.009C4.04033 3.03167 4.15083 3.0685 4.2585 3.1195C4.37183 3.16483 4.48233 3.21867 4.59 3.281L5.831 4.0205L5.219 5.032L3.978 4.2925C3.87033 4.23017 3.77117 4.16783 3.6805 4.1055C3.58983 4.0375 3.50483 3.96383 3.4255 3.8845C3.49917 4.08283 3.536 4.301 3.536 4.539V6.0265H2.295Z" fill="#E61414"/>'+
      '</svg>';
    },5);

    if(this.getModalInfo && this.getModalInfo.current_entity){
      this.isDefaultUser = this.getModalInfo.current_entity.is_default_user;
    }

    // this.fetchAllUserType().then((data)=>{
    //   // console.log('data', data);
    //   if(data && data.data.length){
    //     data.data.map( (item) => {
    //       if (!item.parent_id ) {
    //         if(item.children && item.children.length == 0){
    //           delete item.children;
    //         } 
    //         this.userTypes.push(item);
    //       }
    //     });
    //   }
    // });
    this.fetchAllParentsUserType().then((data)=>{
      // console.log('data', data);
      if(data && data.data.length){
        data.data.map( (item) => {
          // if (!item.parent_id ) {
            if(item.children && item.children.length == 0){
              delete item.children;
            } 
            this.userTypes.push(item);
          // }
        });
      }
    });
  },
  created(){
    // console.log('this.getUserRoles',this.getUserRoles);
    // console.log('this.userDetails',this.userDetails.user_id);
    // console.log('this.this.form.user.id',this.form.user.id);
    // console.log("this.userDetails", this.userDetails);   
    // console.log('this.userTypes',this.userTypes);
  },
};
</script>

<style lang="scss">
// @import "@/design/user_form_modals.scss";

div#add-edit-user {
    div#add-edit-user___BV_modal_content_ {
      width: 491px!important;
      background: #FFFFFF;
      box-shadow: 0px 1px 40px 3px rgb(0 0 0 / 5%);
      border-radius: 26px !important;
      div#add-edit-user___BV_modal_body_{
        .rfid-tags-add {
          .multiselect__content-wrapper::-webkit-scrollbar {
            width: 9px;
            height: 10px !important;
          }
          .multiselect__content-wrapper::-webkit-scrollbar-track {
            background: #c7c7c7;
            padding-top: 30px !important;
            border-radius: 8.5px;
            -webkit-box-shadow: #ffff;
            margin-top: 21px !important;
            margin-bottom: 13px !important;
          }
          .multiselect__content-wrapper::-webkit-scrollbar-thumb {
            background: #666666;
            border-radius: 8.5px;
          }
        }
        
        
        padding:0px!important;
        
          .m-d-gruop > input:focus{
          opacity: 1;
        }
        .vue-treeselect__menu-container{
          z-index: 999999;
        }
        .vue-treeselect--single .vue-treeselect__input {
          padding-left: 37px;
          margin-top: 5px;
        }
        .vue-treeselect__x-container{
          display: none;
          
        }
        .vue-country-select{
          z-index: 99!important;
        }
        .activeLoader{
          opacity: 0.4;
          cursor: not-allowed;
        }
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
            .withImage{
              font-family: 'Lato';
              font-style: normal;
              font-weight: 700;
              font-size: 17px;
              line-height: 20px;
              margin:40px auto 64px auto;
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

        .closeAddUserModal{
          margin-top: 33px;
          margin-right: 33px;
          cursor: pointer;  
        }

        .personal-user-informatoin {
          margin-top: 40px;
          .default-user{
            width: 416px;
            margin: auto;
          }
        }

        .phone-input-wrapper {
          display: grid;
          // grid-template-columns: 106px 294px;
          height:55px!important;
          margin-bottom: 14px !important;
        }

        .spinner-border {
          margin-left: 10px;
          margin-top: 10px;
          height: 30px;
          width: 30px;
          z-index: 1000 !important;
        }
        
        .rfid-spinner-border{
          margin-left: 10px;
          margin-top: 10px;
          height: 20px;
          width: 20px;
          z-index: 1000 !important;
        }
        .phone-email-loader{
          float: right;
          margin-top: -28px;
          margin-right: 7px;
        }

        .rfid-loader{
          float: right;
          margin-top: -51px;
          margin-right: -30px;
        }

        .generate-user-id{
          width: 286px !important;
          margin-right: 15px !important;
        }

        .generate-user-id-btn {
          width: 115px !important;
          height: 55px !important;
          left: 812px;
          top: 663px;
          border: none;
          /* Main Button */

          background: #103F5E;
          border-radius: 4px;
          font-family: 'Lato';
          font-style: normal;
          font-weight: 700;
          font-size: 16px;
          line-height: 17px;
          letter-spacing: 0.25px;
          color: #FFFFFF;
          &:disabled{
            background: #103F5E;
            opacity: 0.4;
            border: none;
            cursor: not-allowed;
          }
        }
        .error-message{
          font-family: 'Lato';
          font-style: normal;
          font-weight: 600;
          font-size: 14px;
          line-height: 19px;
          letter-spacing: 0.25px;
          color: #F46A6A;
          margin-left: 20px;
          margin-bottom: 14px;
        }

        input#phoneNumber{
          &:disabled{
            background: transparent;
            opacity: 0.4 !important;
           
          }
          
        }
        .m-d-gruop > .form-control:disabled ~ label {
  font-family: "Lato";
  font-style: normal;
  font-weight: 700 !important;
  font-size: 10px !important;
  line-height: 17px !important;
  /* or 170% */

  letter-spacing: 0.25px !important;
  
bottom: 38px;
  color: #103f5e !important;

  opacity: 0.4 !important;
}

input#phone:disabled,
input#email:disabled {
  // background: red!important;
  font-family: "Lato";
  font-style: normal;
  font-weight: 600 !important;
  font-size: 14px !important;
  line-height: 17px !important;
  /* identical to box height, or 121% */

  letter-spacing: 0.25px !important;

  color: rgba(0, 0, 0, 0.87) !important;

  opacity: 0.4 !important;
}
        .is-invalid {
          border: 1.5px solid #f46a6a!important;
          border-radius: 4px;
          height: 58px;
        }
        input#userRole{
          background: #F2F2F2!important;
          font-family: 'Lato';
          font-style: normal;
          font-weight: 700!important;
          font-size: 16px!important;
          line-height: 17px!important;
          /* identical to box height, or 106% */

          letter-spacing: 0.25px;

          color: rgba(0, 0, 0, 0.87)!important;

          opacity: 0.8!important;
          
        }
        .multiselect__select:before{
            z-index: 99999;
            border-color: #636161 transparent transparent!important;
          }
        .systemUserHint{
          margin-bottom: 16px;
          hr{
            width: 415px;
            margin: auto;
          }
        }
        .all-user-data{
          width: 416px;
          margin: auto;
        }

        .code-input {
          background : #F2F2F2; 
          border: none;
          border-radius: 4px!important;
          height:55px!important;
          width: 115px !important;
          // margin-left: 14px !important;
        }

        .vue-treeselect__control {
            width: 416px;
            height: 55px;
            background: #f2f2f2 !important;
            margin-bottom: 17px;
            // padding-left: 4px;
            border-radius: 4px;
            border: none;
            position: relative;
            
            .vue-treeselect__multi-value {
                min-height: 55px !important;
                display: flex;
                flex-wrap: wrap;
            .vue-treeselect__placeholder.vue-treeselect-helper-zoom-effect-off {
                position: absolute;
                top: 20px;
                left: 10px;
                font-family: "Lato";
                font-style: normal;
                font-weight: 700;
                font-size: 16px;
                line-height: 17px;
                // margin-left: 15px;
                /* identical to box height, or 106% */

                letter-spacing: 0.25px;

                color: #787878;
            }
        }
        }
        .vue-treeselect svg {
            fill: #636161;
        }
        .vue-treeselect__multi-value-item {
            cursor: pointer;
            display: inline-table;
            background: #103f5e;
            padding: 0px !important;
            border: none;
            border-radius: 6px;
            height: 39px;
            // min-width: 92px;
            color: #ffff;
            font-size: 12px;
            vertical-align: top;
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            letter-spacing: 0.25px;
        }
        .vue-treeselect__value-remove {
            border: none !important;
            width: 33px;
            height: 39px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 6px;
        }

        .phone-input {
          width: 286px !important;
          margin-left: auto;
          background : #F2F2F2; 
          border: none;
          border-radius: 4px!important;
          height:55px!important;
          margin-left: 14px !important;
        }

        input#rfid-tag::placeholder {
          font-family: "Lato";
          font-style: normal;
          font-weight: 400 !important;
          font-size: 16px;
          line-height: 17px;
          /* identical to box height, or 106% */
          letter-spacing: 0.25px !important;
          color: rgba(96, 96, 96, 0.87) !important;
          opacity: 0.8;
        }
        .mb-14{
          margin-bottom: 14px !important;
        }

        .rfid-tag, .label-tag {
          .multiselect {
            z-index: 10;
            .multiselect__input {
              background: #f2f2f2 !important;
            }
            .multiselect__placeholder {
              font-family: "Lato";
              font-style: normal;
              font-weight: 400 !important;
              font-size: 16px;
              line-height: 17px;
              padding-left: 10px;

              letter-spacing: 0.25px;

              color: rgba(96, 96, 96, 0.87) !important;

              opacity: 0.8;
            }
            .multiselect__tag {
              font-size: 16px !important;
              line-height: 17px !important;
              font-family: "Lato" !important;
              font-weight: 700 !important;
              letter-spacing: 0.25px !important;
              padding: 10px 48px 12px 20px !important;
              border-radius: 6px !important;
              max-width: 376px;
              &:first-child {
                margin-top: 25px;
              }
              .multiselect__tag-icon:after {
                font-size: 22px;
              }
              i.multiselect__tag-icon {
                width: 32px;
                font-size: 22px;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              i.multiselect__tag-icon:hover {
                background: #f46a6a;
              }
            }
          }
        }

        .rfid-tag,
        .rfid-tags {
          position: relative;
        }

        .rfid-tag .multiselect__content-wrapper {
          display: none;
          overflow: hidden!important;
        }

        .rfid-tag, .label-tag {
          .multiselect__tags {
            min-height: 55px !important;
            display: grid !important;
          }
          .multiselect__select{
            display: none;
          }
        }

        .multiselect__content-wrapper::-webkit-scrollbar {
          width: 9px;
          height: 30px !important;
        }
        .multiselect__content-wrapper::-webkit-scrollbar-track {
          background: #c7c7c7;
          padding-top: 30px !important;
          border-radius: 8.5px;
          -webkit-box-shadow: #ffff;
          margin-top: 21px !important;
          margin-bottom: 13px !important;
        }
        .multiselect__content-wrapper::-webkit-scrollbar-thumb {
          background: #666666;
          border-radius: 8.5px;
        }

        .multiselect {
          width: 416px;
          border-radius: 4px !important;
        .multiselect__select {
          top: 7px !important;
        }
        .multiselect__select:before {
          z-index: 2;
        }
        .multiselect__tags {
          min-height: 55px !important;
          background: #f2f2f2 !important;
          border-radius: 4px !important;
          border: none !important;
          display: flex;
          align-items: center;
          .multiselect__single {
            background: #f2f2f2 !important;
            font-family: "Lato";
            font-style: normal;
            font-weight: 700 !important;
            font-size: 16px !important;
            line-height: 17px !important;
            margin-left: 7px;
            letter-spacing: 0.25px !important;
            padding-top: 15px;
            color: rgba(0, 0, 0, 0.87) !important;
            opacity: 0.8 !important;
          }
          .multiselect__placeholder {
            font-family: "Lato";
            font-style: normal;
            font-weight: 700;
            font-size: 16px;
            line-height: 17px;
            padding-left: 10px;

            letter-spacing: 0.25px;

            color: rgba(96, 96, 96, 0.87) !important;

            opacity: 0.8;
          }
        }
      }
      
      .selections-label {
        position: absolute;
        color: #103f5e;
        margin: 10px 0 0 20px;
        z-index: 1000;
        font-family: "Lato";
        font-size: 12px;
        font-weight: 700;
        line-height: 17px;
        letter-spacing: 0.25px;
        text-align: left;
      }

      .highZIndex{
        z-index: 99;
    }

      .vue-treeselect__menu::-webkit-scrollbar {
    width: 9px;
    height: 30px !important;
  }
  .vue-treeselect__menu::-webkit-scrollbar-track {
    background: #c7c7c7;
    padding-top: 30px !important;
    border-radius: 8.5px;
    -webkit-box-shadow: #ffff;
    margin-top: 5px !important;
    margin-bottom: 13px !important;
  }
  .vue-treeselect__menu::-webkit-scrollbar-thumb {
    background: #666666;
    border-radius: 8.5px;
  }
  .vue-treeselect__list {
    width: 406px;
  }
  .vue-treeselect__option {
    border-top: 1px solid #7070701f;
    padding-right: 10px;
  }
  .vue-treeselect__label {
    font-size: 16px;
    font-weight: 400;
    font-size: 16px;
    font-family: lato;
    color: #787878;
    padding-left: 12px;
    padding-top: 10px;
    padding-bottom: 10px;
    white-space: normal;
    // line-break: anywhere;
  }
  .vue-treeselect__list-item {
    width: 98% !important;
  }

  .vue-treeselect__list:first-of-type
    > .vue-treeselect__list-item:first-of-type
    > .vue-treeselect__option:first-of-type {
    border-top: none;
  }
  .vue-treeselect__input-container {
    font-size: 16px;
    margin-top: 15px;
    padding-left: 15px;
  }
  .vue-treeselect__checkbox {
    background-color: #ffffff !important;
    padding: 5px !important;
    border: 3px solid #9f9f9f !important;
    border-radius: 3px !important;
    width: fit-content !important;
    height: fit-content !important;
  }
  .vue-treeselect__checkbox--checked {
    background-color: #757575 !important;
    border: solid #757575 3px !important;
  }
  .vue-treeselect__check-mark,
  .vue-treeselect__minus-mark {
    background-color: #757575 !important;
    border: none !important;
  }
  .vue-treeselect--disabled .vue-treeselect__placeholder {
    opacity: 0.3;
    margin-left: 20px;
  }

  .vue-treeselect__placeholder.vue-treeselect-helper-zoom-effect-off{
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;
    padding-top: 20px;
    padding-left: 15px;
    letter-spacing: 0.25px;
    color: #787878;
    margin-left: 36px;
  }
  .vue-treeselect__single-value {
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;
    /* identical to box height, or 106% */

    letter-spacing: 0.25px;
    padding-top: 30px;
        padding-left: 15px;
    color: rgba(0, 0, 0, 0.87);
    margin-left: 30px;
    opacity: 0.8
  }

      .rfid-notes{
        font-family: 'Lato';
        font-style: normal;
        font-weight: 700;
        font-size: 14px;
        line-height: 20px;
        letter-spacing: 0.25px;
        color: #939393;
        margin-left: 50px;
        margin-top: 14px;
      }

      .mb-14{
        margin-bottom: 14px !important;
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
  // opacity: 0.45 !important;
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
  // position: absolute;
  // left: 40% !important;
  // top: 35% !important;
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
      

      // .user-avatar{
      //   margin-left: 30%;
      // }
</style>
