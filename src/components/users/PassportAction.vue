<template>
  <div class="wrapper">
    <p class="title">
      {{
        getModalInfo.type == "invite"
          ? "Invite User to Dashboard"
          : "Revoke User from Dashboard"
      }}
    </p>
    <div class="content">
      <!-- header  -->
      <!-- invite  -->
      <div v-if="getModalInfo.type == 'invite'">
        <p class="Addaemail-phone">Add Email Address or Phone Number</p>
        <!-- new email  -->
        <div class="email-input " :class="!$v.form.email.email || emailDuplicated ? 'vp-mb-35': 'vp-mb-15' ">
          <!-- <div class="input-wrapper">
            <div class="form-group m-d-gruop "
            :class="
                emailDuplicated && 'invalid-value'
              ">
              <b-form-input
                id="email"
                name="email"
                type="email"
                
                v-model="form.email"
                required
                @input="
                    $v.phone_input.$touch();
                    emailDuplicated = false;
                  "
              />
              <label for="phone" :class="{'unique-invalid': !!form.email}">Email Address</label>
            </div>
          </div> -->
          
          <VpInput v-model.trim="form.email" type="text" :class="!$v.form.email.email || emailDuplicated ? 'vp-mb-30' : ''" width="416" placeholder="Email Address" label="Email Address"
          :isLoading="emailLoading" :errMsg="!$v.form.email.email ? 'Invalid email address' : emailDuplicated ? 'Email address already exists, try a different one' : '' "
          :invalid="!$v.form.email.email || emailDuplicated" @input="checkDuplicationData('email')" />

          <!-- <div class="err-wrapper">
            <div v-if="submitted && !$v.form.email.email">
              <span class="error-value">Invalid email address</span>
            </div> -->
            <!-- <div v-if="submitted && !$v.form.email.required">
              <span class="error-value">Email address is required</span>
            </div> -->
            <!-- <div v-if="submitted && emailDuplicated">
                <span class="error-value">
                  Email address already exists, try a different one
                </span>
              </div>
          </div> -->


        </div>
        <!-- current phone  -->
        <div class="current-phone" v-if="getModalInfo.data.phone && !updatePhone" >
          <div class="phone-group" >
            <label for="phone" class="label d-none d-md-block">Phone number</label>
            <div id="phone" class="phone-number"> {{ getModalInfo.data.phone ? `+${getModalInfo.data.phone}` : "" }}</div>
          </div>
          <div class="phone-numbe-wrapper">
            <p @click="onUpdatePhone" class="update-text">Change</p>
          </div>
        </div>

        <!-- new phone  -->
        <div v-if="updatePhone || !getModalInfo.data.phone" class="phone-input">

          <!-- <div class="input-wrapper"> -->
            <div class="row-group phone-group justify-content-start">
              <VueCountryCode class="country-code-input" :disabledFetchingCountry="false" @onSelect="onSelectUserCountryCode"
                :enabledCountryCode="true" :preferredCountries="['GB', 'US', 'CN']" :class="phoneDuplicated && 'invalid-value'"
              />
              <!-- <div class="form-group m-d-gruop" :class="phoneDuplicated && 'invalid-value'" >
                <b-form-input id="phone"  v-model.trim="phone_input"
                  type="number"
                  required
                  @input="
                    $v.phone_input.$touch();
                    phoneDuplicated = false;
                  "
                />
                <label for="phone">Phone Number</label>
              </div> -->

              <VpInput v-model.trim="phone_input" type="number" :isLoading="phoneLoading" width="288" placeholder="Phone Number" label="Phone Number"
              :invalid="!$v.phone_input.numeric || phoneDuplicated" @input="checkDuplicationData('phone')" />

            </div>
          <!-- </div> -->

          <div style="margin-top:8px!important;padding-left:0px!important" class="err-wrapper">
            <!-- <div v-if="submitted && !$v.phone_input.required">
              <span class="error-value">Phone number is required</span>
            </div> -->
            <div v-if="!$v.phone_input.numeric">
              <span class="error-value">
                Phone number should contain only digits
              </span>
            </div>
            <div v-else-if="!$v.phone_input.maxLength">
              <span class="error-value">
                You exceeds phone number maximum length
              </span>
            </div>
            <div v-if="phoneDuplicated">
              <span class="error-value">
                Phone number already exists, try a different one
              </span>
            </div>
          </div>
        </div>


        <hr class="h-line input-h-line" />

        <!-- <div class="select-input-wrapper role-input select-role"> -->


          <!-- <div ref="dropdown" class="input-wrapper" v-if="user_roles_list.length > 0">
            <span class="role-label" v-if="user_role">
              User Role
            </span>
            <multiselect id="server" class="custom-multi-select" v-model="user_role"
              :options="user_roles_list" placeholder="User Role"
              label="name" open-direction="bottom" :show-labels="false"
              :allowEmpty="true" @open="expandModalHeight" @close="collapseModalHeight"
            />
          </div>
          <b-spinner v-if="user_roles_list.length == 0"  variant="secondary" role="status" size="sm" class="wizard-spinner"/> -->

          <VpMultiselect class="top-15" zIndex="10" :showPlaceholderIcon="true" width="416" :isLoading="userRolesLoading" :showOptionsBorder="true" 
            :showNoResults="true" v-model="user_role" label="name" :options="user_roles_list" :allowEmpty="true" :show-labels="false"
            title="User Role" :disabled="!user_roles_list.length" noResultMessage="No results found" 
            />

          <div v-if="user_role" class="roles-hint">
              <span> <b>Note:</b>
                The user will be able to access all the data related to the sites and user types specified below. </span>
          </div>

        <!-- </div> -->
        
        <VpTreeselect class="top-15" zIndex="11" :showPlaceholderIcon="true" width="416" :showOptionsBorder="true" :showNoResults="true"
          v-model="form.sites"  :options="sitesOptions" :allowEmpty="true" :show-labels="true" :isLoading="sitesLoading"
          label="Site" :disabled="!sitesOptions.length"  noResultMessage="No results found" />

        <VpTreeselect class="top-15" zIndex="12" :showPlaceholderIcon="true" width="416" :showOptionsBorder="true" :showNoResults="true"
          v-model="form.user_types"  :options="userTypesOptions" :allowEmpty="true" :show-labels="true" :isLoading="userTypesLoading"
          label="User Type" :disabled="!userTypesOptions.length"  noResultMessage="No results found" dropDownStyle="relative" @onOpen="scrollToElement"/>

      </div>
      <!-- revoke  -->
      <div v-else class="text-center">
        <p class="revoke-confirmation">

          Are you sure you want <b>“Revoke”</b> {{ getModalInfo.data.fullName }} from
          dashboard?
        </p>
      </div>
    </div>
    <hr class="h-line action-h-line" />
    <!-- invite actions  -->
    <div class="action-btns" v-if="getModalInfo.type == 'invite'">
      <button class="submit-btn btn btn-primary" ref="inviteSubmitBtn" size="md" @click="onSubmit" :disabled="getLoading || submitted || !(form.email || form.phone) 
      || $v.$invalid || emailDuplicated  || phoneDuplicated || !user_role || !form.sites.length|| !form.user_types.length" >
        <i  v-if="getLoading"  class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded" ></i>
        <span v-else>Invite</span>
      </button>
      <button class="btn btn-outline-danger" @click="$bvModal.hide('passportAction')" > Cancel </button>
    </div>
    
    <!-- revoke actions  -->
    <div class="action-btns" v-else>
      <button
        class="cancel-btn btn btn-primary"
        @click="$bvModal.hide('passportAction')"
      >
        Cancel
      </button>
      <button class="btn btn-outline-danger" size="md" @click="onSubmit">
        <i
          v-if="getLoading"
          class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"
        ></i>
        <span v-else>Revoke</span>
      </button>
    </div>
  </div>
</template>


<script>
import { mapActions, mapGetters } from "vuex";
import {
  email,
  numeric,
  maxLength,
  requiredIf,
} from "vuelidate/lib/validators";
import VueCountryCode from "vue-country-code";

export default {
  name: "PassportAction",
  components: { VueCountryCode },
  data() {
    return {
      emailDuplicated: false,
      phoneDuplicated: false,
      multipleSelected: false,
      user_id: null,
      users_ids: null,
      form: {
        email: '',
        phone: '',
        system_user: true,
        sites : [],
        user_types : [],
      },
      submitted: false,
      user_role: null,
      user_roles_list: [],
      phone_input: '',
      updatePhone: false,
      sitesOptions : [],
      userTypesOptions : [],
      sitesLoading : true,
      userTypesLoading : true,
      userRolesLoading : true,
      phoneLoading : false,
      emailLoading : false,
    };
  },
  validations: {
    form: {
      email: {
        email,
        required: requiredIf(function() {
          const {
            form: { phone },
          } = this;
          return phone ? false : true;
        }),
      },
    },
    phone_input: {
      numeric,
      maxLength: maxLength(50),
      required: requiredIf(function() {
        const {
          form: { email,phone },
        } = this;
        return email || phone ? false : true;
      }),
    },
  },
  computed: {
    ...mapGetters("modal", ["getModalInfo", "getModalState"]),
    ...mapGetters("users", ["getLoading"]),
    ...mapGetters("authfack", ["currentEntity"]),
  },
  watch: {
    getModalState(state) {
      state && this.$bvModal.hide("passportAction");
    },
    phone_input(phone_input) {
      this.form.phone =
        phone_input && phone_input.length > 0
          ? `${this.userCountryCode}${phone_input}`
          : null;
    },
  },
  methods: {
    ...mapActions("users", ["inviteInvokeUser", "resetLoading", "fetchUserRoles"]),
    ...mapActions("sites", [ "fetchAllSites" ]),
    ...mapActions("userType", ["fetchAllParentsUserType"]),
    ...mapActions("visit", ["fetchUsersByEmailOrPhone"]),
    // expandModalHeight() {
    //   this.$nextTick(() => {
    //     this.$refs.dropdown.classList.add('custom-margin');
    //   });
    // },
    // collapseModalHeight() {
    //   this.$nextTick(() => {
    //     this.$refs.dropdown.classList.remove('custom-margin');
    //   })
    // },
    scrollToElement(){
      setTimeout(() => {
        const el = this.$refs.inviteSubmitBtn;
        el?.scrollIntoView({behavior: 'smooth'});
      }, 0);
    },
    checkDuplicationData(type){
      let value = '';
      this.phoneLoading = false;
      this.emailLoading = false;
      this.submitted = true;

      if(type == 'email'){
        this.emailDuplicated = false;
        this.emailLoading = true;
        value = this.form.email;
      }else if(type == 'phone'){
        this.phoneLoading = true;
        this.phoneDuplicated  = false;
        value = this.phone_input ? this.userCountryCode + this.phone_input :'';
      }

      // console.log('value', value);

      if(type && value && value.length > 0){
        let formData = new FormData();
        formData.append('entity_id', this.currentEntity.id);
        formData.append('user_id', this.user_id ? this.user_id : '');
        formData.append('field', type);
        formData.append('value', value);
        setTimeout( async () => { 
          await this.fetchUsersByEmailOrPhone(formData).then((data) => {
            if(!data.data.available){
                if(data.data.field == 'email'){
                  this.emailDuplicated  = true;
                }else if(data.data.field == 'phone'){
                  this.phoneDuplicated  = true;
                }
            }
            this.emailLoading = false;
            this.phoneLoading = false;
            this.submitted = false;
          })
        },2000)
      }else{
        this.phoneLoading = false;
        this.emailLoading = false;
        this.submitted = false;
      }
    },
    onSubmit() {
      this.submitted = true;
      // this.$v.$touch();
      const {
        user_id,
        currentEntity,
        getModalInfo,
        users_ids,
        multipleSelected,
        inviteInvokeUser,
        form: { email, phone, sites, user_types },
      } = this;

      if (!this.$v.$error) {
        const obj = {
          user_ids: multipleSelected ? users_ids : [user_id],
          entity_id: currentEntity.id,
          type: getModalInfo.type,
          sites_ids : sites,
          user_types_ids : user_types,
          data: {
            email,
            phone,
            system_user: getModalInfo.type == "revoke" ? 0 : 1,
          },
        };
        if (getModalInfo.type == "invite") obj.role_id = this.user_role.id;
          
        inviteInvokeUser(obj).then(()=>{
          // console.log('aaaaaa');
          this.$emit('changeUserStatusOrDeleted');
          if (getModalInfo.type == "invite") {
            this.$emit("changeUsersPassportStatus", obj.user_ids);
          }
        }).catch((err) => {
          // console.log('invite err', err.data.errors.email);
          if (err.data.errors.email) this.emailDuplicated = true;
          if (err.data.errors.phone) this.phoneDuplicated = true;
        });
      }
    },
    onSelectUserCountryCode({ dialCode }) {
      this.phoneDuplicated = false;
      this.userCountryCode = dialCode;
      this.form.phone =
        this.phone_input && this.phone_input.length > 0
          ? `${this.userCountryCode}${this.phone_input}`
          : null;
    },
    onUpdatePhone() {
      this.updatePhone = true;
      this.form.phone = null;
    },
  },
  beforeMount() {
    this.fetchUserRoles().then((data) => {
      // console.log('user_roles_list', data.data);

      this.user_roles_list = data.data;
      // for (let i = 0; i < data.data.length; i++) {
      //   this.user_roles_list.push({ id: data.data[i].id, name: data.data[i].name });
      // }
      this.userRolesLoading = false;
    });

    this.fetchAllParentsUserType().then((data)=>{
      // console.log('userTypesOptions', data.data);
      // if(data && data.data.length){
      //   data.data.map( (item) => {
      //     if (!item.parent_id ) {
      //       if(item.children && item.children.length == 0){
      //         delete item.children;
      //       } 
      //       this.userTypesOptions.push(item);
      //     }
      //   });
      // }
      this.userTypesOptions = data.data;
      this.userTypesLoading = false;
    });

    this.fetchAllSites().then((data)=>{
        this.sitesOptions = data.data;
        this.sitesLoading = false;
    });

    this.resetLoading();
    this.form.phone = this.getModalInfo.data.phone;
    this.form.email = this.getModalInfo.data.email ?? '';
    if (Array.isArray(this.getModalInfo.data)) {
      this.multipleSelected = true;
      this.users_ids =
        this.getModalInfo.data.length > 0 &&
        this.getModalInfo.data.map((user) => user.UniqueId);
    } else {
      this.user_id = this.getModalInfo.data.id;
    }
  },
};
</script>

<style lang="scss" scoped>
.wrapper {
  .content {
    // padding: 0 10px;
    width: 416px;
    margin: auto;
  }
  .input-label {
    font-weight: normal;
    font-size: 14px;
    letter-spacing: 0.25px;
    color: rgba(0, 0, 0, 0.6);
    margin-bottom: 30px;
  }
  // .email-input {
  //   margin-bottom: 25px;
  // }
  // .current-phone {
  //   display: flex;
  //   justify-content: space-between;
  //   margin-bottom: 22px;
  //   padding-left: 18px;
  //   .label {
  //     font-weight: normal;
  //     font-size: 16px;
  //     line-height: 17px;
  //     letter-spacing: 0.25px;
  //     color: rgba(96, 96, 96, 0.87);
  //     opacity: 0.8;
  //   }
  //   .phone-numbe-wrapper {
  //     text-align: right;
  //     .phone-number {
  //       font-weight: bold;
  //       font-size: 16px;
  //       line-height: 17px;
  //       letter-spacing: 0.25px;
  //       color: rgba(0, 0, 0, 0.87);
  //       opacity: 0.8;
  //       margin-bottom: 11px;
  //     }
  //     .update-text {
  //       font-weight: bold;
  //       font-size: 14px;
  //       line-height: 17px;
  //       letter-spacing: 0.25px;
  //       color: #103f5e;
  //       text-decoration: none;
  //       margin-bottom: 0;
  //       cursor: pointer;
  //     }
  //   }
  // }
  .phone-input {
    margin-bottom: 3px;
  }
  .vue-country-select {
    height: 57px;
    z-index: auto;
    margin-right: 0.7rem;
    border: 0;
    border-radius: 4px !important;
    width: 120px;
    &:focus div {
      outline: none !important;
      border: 0 !important;
    }
    background: #f2f2f2;
    color: #606060;
  }
  .row-group {
    display: flex;
    justify-content: space-between;
    width: 100%;
  }
  .input-h-line {
    margin: 24px 0 24px 0;
  }
  .action-h-line {
    margin: 30px 0 19px 0;
  }
  .email-input {
    .err-wrapper {
    margin-top: -8px;
    margin-bottom: 14px;
  }
}
.phone-input {
  .err-wrapper {
    margin-top:  5px;
    margin-left: 2px;
  }
  .error-value{
    margin-top:  5px;
    margin-left: 2px;
  }
}
  .select-role {
    .input-wrapper {
      display: flex;
      align-items: center;
      background-color: #f3f3f3;
      height: 55px;
    }
  }
  .revoke-confirmation {
    font-family: 'Lato';
    font-style: normal;
    font-weight: 400;
    font-size: 20px;
    line-height: 27px;
    text-align: center;

    color: #787878;
  }
  .cancel-btn {
    margin-right: 30px;
  }
}
</style>
<style lang="scss">
.custom-margin {
    margin-bottom: 150px;
}
div#passportAction {
  .modal-dialog-scrollable .modal-content,.modal-dialog-scrollable .modal-body{
    // overflow: visible!important;
  }
}
div#passportAction___BV_modal_content_ {
  width: 579px;
  margin-top: 50px;
  margin-bottom: 50px;
  border-radius: 26px;
  div#passportAction___BV_modal_body_{
    
      // .m-d-gruop > .form-control ~ label,.m-d-gruopp > .form-control ~ label{
      //   bottom: 36px!important;
      // }
      .error-value{
        font-weight: 600;
        line-height: 19px;
        font-size: 14px;
      }
      .spinner-border{
        width: 20px!important;
        height: 20px!important;
      }
      // .wizard-spinner{
      //   // position: absolute!important;
      //   top: 26px!important;
      //   right: 26px!important;
      //   z-index: 1!important;
      // }
      .custom-multi-select  {
  position: relative;
}

.role-label {
  position: absolute;
  color: #103f5e;
  // margin: -50px 0 10 20px;
  // top: 20px;
  margin-top: -25px;
  margin-left: 20px;
  z-index: 2;
  font-family: "Lato";
  font-size: 15px;
  font-weight: 700;
  line-height: 17px;
  letter-spacing: 0.25px;
  text-align: left;
}
.role-label {
  z-index: 99;
}
      .multiselect__select:before{
        z-index: 1;
        top: 80%;
      }
    p.Addaemail-phone {
    font-family: 'Lato';
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 22px;
    text-align: center;
    color: #787878;
    margin-bottom: 16px;
}
.current-phone {
  display: flex;
  .phone-numbe-wrapper {
    cursor: pointer;
    background: #103F5E;
    border-radius: 4px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;
    letter-spacing: 0.25px;
    color: #FFFFFF;
    width: 115px;
    height: 55px;
}
  .phone-group {
    pointer-events:none;
    width: 285px;
    margin-right: 15px;
    background: #F2F2F2;
    border-radius: 4px;
    padding-left: 20px;
    // margin-left: -20px;
    label.label{
      font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 12px;
line-height: 17px;
margin-top: 9px;
margin-bottom: 1px;
letter-spacing: 0.25px;
opacity: .5!important;
color: #103F5E;
    }
    div#phone {
    font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 17px;
    letter-spacing: 0.25px;
    color: rgba(0, 0, 0, 0.87);
    opacity: .5!important;
    margin-bottom: 11px;
}



}

}
// .multiselect__content-wrapper{
//     z-index: 1001!important;
//   }
// .multiselect__tags{
 
//   background: #F2F2F2!important;
//     height: 55px!important;
//     border: none!important;
//     border-radius: 4px!important;
//     font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// /* identical to box height, or 106% */

// letter-spacing: 0.25px;

// color: #787878;
// .multiselect__select {
//     margin-top: 5px;
   
// }
// span.multiselect__single{
//   background: #F2F2F2!important;
//     padding-top: 20px;
//     margin-left: 10px;
//     font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// /* identical to box height, or 106% */

// letter-spacing: 0.25px;

// color: #4A4A4A;
// }
// span.multiselect__placeholder {
//     font-family: 'Lato';
//     font-style: normal;
//     font-weight: 700;
//     font-size: 16px;
//     line-height: 17px;
//     letter-spacing: 0.25px;
//     color: #787878;
//     margin-top: 12px;
//     margin-left: 7px;
// }

// input#server{
//   background: #F2F2F2!important;
//   padding: 10px;
//   &::placeholder{
//     background: #F2F2F2;
//     font-family: 'Lato';
// font-style: normal;
// font-weight: 700;
// font-size: 16px;
// line-height: 17px;
// margin-top: 12px;

// letter-spacing: 0.25px;
//   }
// }

// }
.content ul{
    margin-left: 0px!important;
  }
  
  }

  .roles-hint{
    width: 377px;
    margin-left: 20px;
    margin-top: 8px;
    color:  #939393;
    font-family: Lato;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 19px;
    letter-spacing: 0.25px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex-shrink: 0;
}


}

.top-15{
  margin-top: 15px !important;
}
</style>