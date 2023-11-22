<template>
    <Layout>
        <editAnnouncementMessageModal/>
        <div class="d-flex" style="align-items: baseline;">
            <Breadcrumb style="background-color: transparent" :items="items" />
        </div>
        <div class="addAnnouncement-form">

            <VpInput @input="changeToEdit" v-model="title" maxlength="50" type="text" width="416" placeholder="Title" label="Title"/>

            <div class="announcement-notes">
                <vp-QuillEditor @updateQuillEditor="changeToEdit" v-model="description" ref="quillEditor" placeholder="Announcement"/>
            </div>

            <VpInput v-model="url" type="text" width="416" placeholder="URL (Optional)" label="URL (Optional)"
            @input="checkUrlValidation" :errMsg="'Invalid URL.'" :invalid="invalidUrl" :class="invalidUrl ? 'mb-34' : ''"/>

            <VpTreeselect zIndex="100" class="mt-16" :showPlaceholderIcon="true" width="416" :showOptionsBorder="true" :showNoResults="true"
                v-model="userTypes" :isLoading="userTypesLoading" :options="userTypesOptions" :allowEmpty="true" :show-labels="true" :isMultiple="true"
                label="User Type" :sortValueBy="'INDEX'" :flat="true" noResultMessage="No results found" @select="changeToEdit" @deselect="changeToEdit" />

            <div class="urgent-announcement mt-16">
                <p class="label">Urgent announcement</p>
                <b-form-checkbox @change="changeToEdit" class="switch-gray announcement-switch" switch size="lg" v-model="urgent" />
            </div>

            <div class="urgent-announcement mt-16">
                <p class="label">Pinned announcement</p>
                <b-form-checkbox @change="changeToEdit" class="switch-gray announcement-switch" switch size="lg" v-model="pinned" />
            </div>

            <div class="announcement-seperator-line"></div>

            <h6 class="announcement-date-titles">Announcement publish</h6>

            <div  class="d-flex  custom-radios-group custom-radios">

                <div class="date-radios mt-5">
                    <input type="radio" id="immediately" name="announcementPublishDateString" v-model="announcementPublishDateString"
                    @change="changeAnnouncementPublishAndExpirtDateString()" value="immediately">
                    <label for="immediately">Immediately</label>
                </div>

                <div class="d-flex ">

                    <div class="date-radios mt-5">
                        <input type="radio" id="customPublishDateTime" name="announcementPublishDateString" v-model="announcementPublishDateString"
                        @change="changeAnnouncementPublishAndExpirtDateString()" value="customPublishDateTime">
                        <label for="customPublishDateTime">Custom date and time:</label>
                    </div>

                    <div class="d-flex mt-14 ml-21">

                        <div class="mr-15 publish-label">
                            <span class="date-time-labelOne" v-if="announcementPublishDate">
                                Publish Date
                            </span>
                            <div :class="invalidAnnouncementPublishDate ? 'is-invalid' :''">
                                <date-picker @input="changeAnnouncementPublishDate" class="pre-reg-datepicker" 
                                :class="announcementPublishDateString != 'customPublishDateTime' ? 'disabledOpacity' :announcementPublishDate ? 'date-with-value': ''" 
                                :first-day-of-week="1" lang="en" :disabled="announcementPublishDateString == 'customPublishDateTime' ? false : true"
                                value-type="date" v-model="announcementPublishDate" format="DD/MM/Y" placeholder="Publish Date" :disabledDate="disablePublishDates" >
                                    <i slot="icon-calendar">
                                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M0.666656 14.8332C0.666656 16.2498 1.74999 17.3332 3.16666 17.3332H14.8333C16.25 17.3332 17.3333 16.2498 17.3333 14.8332V8.1665H0.666656V14.8332ZM14.8333 2.33317H13.1667V1.49984C13.1667 0.999837 12.8333 0.666504 12.3333 0.666504C11.8333 0.666504 11.5 0.999837 11.5 1.49984V2.33317H6.49999V1.49984C6.49999 0.999837 6.16666 0.666504 5.66666 0.666504C5.16666 0.666504 4.83332 0.999837 4.83332 1.49984V2.33317H3.16666C1.74999 2.33317 0.666656 3.4165 0.666656 4.83317V6.49984H17.3333V4.83317C17.3333 3.4165 16.25 2.33317 14.8333 2.33317Z"
                                            :fill="announcementPublishDate ? '#103F5E' : '#787878'"/>
                                        </svg>
                                    </i>
                                </date-picker>
                            </div>
                            <div v-if="invalidAnnouncementPublishDate" class="err-wrapper">
                                <div class="announcement-error-message">
                                    <span class="error-value">Publish date can’t be before today.</span>
                                </div>
                            </div>
                        </div>

                        <div class="announcement-publish-time">
                            <span class="date-time-labelOne" v-if="announcementPublishTime">
                                Publish Time
                            </span>
                            <div :class="invalidAnnouncementPublishTime ? 'is-invalid' :''">
                                <date-picker @open="checkAnnouncementPublishTime" @input="changeAnnouncementPublishTime" id="publish_time" class="pre-reg-datepicker" 
                                :class="announcementPublishDateString != 'customPublishDateTime' ? 'disabledOpacity' : announcementPublishTime? 'date-with-value' : ''" 
                                :use12h="true" :show-second="false" format="hh:mm A" lang="en" value-type="date" type="time"
                                    placeholder="Publish Time" :disabled="announcementPublishDateString == 'customPublishDateTime' ? false : true" v-model="announcementPublishTime"
                                    :default-value="defaultPublishTime" :disabled-time="disablePublishTime"> 
                                    <i slot="icon-calendar">
                                        <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M9.5 0.75C4.6875 0.75 0.75 4.6875 0.75 9.5C0.75 14.3125 4.6875 18.25 9.5 18.25C14.3125 18.25 18.25 14.3125 18.25 9.5C18.25 4.6875 14.3125 0.75 9.5 0.75ZM12.5625 11.25C12.3 11.6875 11.775 11.775 11.3375 11.6L9.0625 10.2875C8.8 10.1125 8.625 9.85 8.625 9.5V5.125C8.625 4.6 8.975 4.25 9.5 4.25C10.025 4.25 10.375 4.6 10.375 5.125V8.975L12.2125 10.025C12.65 10.2875 12.7375 10.8125 12.5625 11.25Z"
                                            :fill="announcementPublishTime ? '#103F5E' : '#787878'"
                                            />
                                        </svg>
                                    </i>
                                </date-picker>
                            </div>
                            <div v-if="invalidAnnouncementPublishTime" class="err-wrapper">
                                <div class="announcement-error-message">
                                    <span class="error-value">Publish time can’t be before now.</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <h6 class="announcement-date-titles">Announcement expiry</h6>
            <div  class="d-flex custom-radio-group custom-radio">

                <div class="date-radios mt-5">
                    <input type="radio" id="never" name="announcementExpiryDateString" v-model="announcementExpiryDateString"
                    @change="changeAnnouncementExpiryDateString()" value="never">
                    <label for="never">Never</label>
                </div>

                <div class="d-flex">
                    
                    <div class="date-radios mt-5">
                        <input type="radio" id="customExpiryDateTime" name="announcementExpiryDateString" v-model="announcementExpiryDateString"
                        @change="changeAnnouncementExpiryDateString()" value="customExpiryDateTime">
                        <label for="customExpiryDateTime">Custom date and time:</label>
                    </div>

                    <div class="d-flex mt-14 ml-21">

                        <div class="mr-15 publish-label">
                            <span class="date-time-labelOne" v-if="announcementExpiryDate">
                                Expiry Date
                            </span>
                            <div :class="invalidAnnouncementExpiryDate ? 'is-invalid' :''">
                                <date-picker @input="changeAnnouncementExpiryDate" class="pre-reg-datepicker" :class="announcementExpiryDateString != 'customExpiryDateTime' ? 'disabledOpacity' :announcementExpiryDate ? 'date-with-value' :''" 
                                :first-day-of-week="1" lang="en" :disabled="announcementExpiryDateString == 'customExpiryDateTime' ? false : true"
                                value-type="date" v-model="announcementExpiryDate" format="DD/MM/Y" placeholder="Expiry Date" :disabledDate="disableExpiryDates">
                                    <i slot="icon-calendar">
                                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M0.666656 14.8332C0.666656 16.2498 1.74999 17.3332 3.16666 17.3332H14.8333C16.25 17.3332 17.3333 16.2498 17.3333 14.8332V8.1665H0.666656V14.8332ZM14.8333 2.33317H13.1667V1.49984C13.1667 0.999837 12.8333 0.666504 12.3333 0.666504C11.8333 0.666504 11.5 0.999837 11.5 1.49984V2.33317H6.49999V1.49984C6.49999 0.999837 6.16666 0.666504 5.66666 0.666504C5.16666 0.666504 4.83332 0.999837 4.83332 1.49984V2.33317H3.16666C1.74999 2.33317 0.666656 3.4165 0.666656 4.83317V6.49984H17.3333V4.83317C17.3333 3.4165 16.25 2.33317 14.8333 2.33317Z"
                                            :fill="announcementExpiryDate ? '#103F5E' : '#787878'"/>
                                        </svg>
                                    </i>
                                </date-picker>
                            </div>
                            <div v-if="invalidAnnouncementExpiryDate" class="err-wrapper">
                                <div class="announcement-error-message">
                                    <span class="error-value">Expiry date can’t be before today.</span>
                                </div>
                            </div>
                        </div>

                        <div class="publish-label">
                            <span class="date-time-labelOne" v-if="announcementExpiryTime">
                                Expiry Time
                            </span>
                            <div :class="invalidAnnouncementExpiryTime ? 'is-invalid' :''">
                                <date-picker @open="checkAnnouncementExpiryTime" @input="changeAnnouncementExpiryTime" id="expiry_time" class="pre-reg-datepicker" :class="announcementExpiryDateString != 'customExpiryDateTime' ? 'disabledOpacity' : announcementExpiryTime ? 'date-with-value' :''"
                                :use12h="true" :show-second="false" format="hh:mm A" lang="en" value-type="date" type="time"
                                    placeholder="Expiry Time" :disabled="announcementExpiryDateString == 'customExpiryDateTime' ? false : true" v-model="announcementExpiryTime" 
                                    :default-value="defaultExpiryTime" :disabled-time="disableExpiryTime">
                                    <i slot="icon-calendar">
                                        <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M9.5 0.75C4.6875 0.75 0.75 4.6875 0.75 9.5C0.75 14.3125 4.6875 18.25 9.5 18.25C14.3125 18.25 18.25 14.3125 18.25 9.5C18.25 4.6875 14.3125 0.75 9.5 0.75ZM12.5625 11.25C12.3 11.6875 11.775 11.775 11.3375 11.6L9.0625 10.2875C8.8 10.1125 8.625 9.85 8.625 9.5V5.125C8.625 4.6 8.975 4.25 9.5 4.25C10.025 4.25 10.375 4.6 10.375 5.125V8.975L12.2125 10.025C12.65 10.2875 12.7375 10.8125 12.5625 11.25Z"
                                            :fill="announcementExpiryTime ? '#103F5E' : '#787878'"
                                            />
                                        </svg>
                                    </i>
                                </date-picker>
                            </div>
                            <div v-if="invalidAnnouncementExpiryTime" class="err-wrapper">
                                <div class="announcement-error-message">
                                    <span class="error-value">Expiry time can’t be before now.</span>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>

            <div class="submit-action">
                <b-button @click="onSubmit()" type="button" class="d-flex align-items-center add-announcement-btn" pill variant="primary"
                :disabled="!title || !description || !announcementPublishDateString || !announcementExpiryDateString || isSubmitted
                ? true : announcementPublishDateString == 'customPublishDateTime' && (!announcementPublishDate || !announcementPublishTime) ? true :
                announcementExpiryDateString == 'customExpiryDateTime' && (!announcementExpiryDate || !announcementExpiryTime) ? true  : userTypes && userTypes.length && !invalidUrl && 
                !invalidAnnouncementPublishDate && !invalidAnnouncementPublishTime && !invalidAnnouncementExpiryDate && !invalidAnnouncementExpiryTime ?  false : true "
                 size="sm">{{ action }} <i v-if="isLoading" style="margin-left:5px" class="bx bx-loader bx-spin font-size-16 align-middle rounded"></i></b-button>
            </div>
        </div>
    </Layout>
</template>
  
<script>
    import { mapActions, mapGetters } from "vuex";
    import Layout from "../../layouts/main";
    import Breadcrumb from "@/components/breadcrumb/Breadcrumb";
    import editAnnouncementMessageModal from "@/components/announcements/editAnnouncementMessageModal";
    import moment from "moment";

    export default {
        name: "addAnnouncementForm",
        title: "Add Announcement",
        data() {
            return {
                announcementId : null,
                title : null,
                description : null,
                url : null,
                clear_url : false,
                invalidUrl : false,
                userTypes : [],
                urgent : false,
                pinned : false,
                announcementPublishDateString : 'immediately',
                announcementPublishDate : null,
                invalidAnnouncementPublishDate : false,
                announcementPublishTime : null,
                invalidAnnouncementPublishTime : false,
                announcementExpiryDateString : 'never',
                announcementExpiryDate : null,
                invalidAnnouncementExpiryDate : false,
                announcementExpiryTime : null,
                invalidAnnouncementExpiryTime : false,
                defaultPublishTime : null, 
                defaultExpiryTime : null, 
                userTypesLoading : true,
                userTypesOptions : [],
                regUrl : /^(https?|ftp):\/\/(([a-z\d]([a-z\d-]*[a-z\d])?\.)+[a-z]{2,}|localhost)(\/[-a-z\d%_.~+]*)*(\?[;&a-z\d%_.~+=-]*)?(\/#[-a-z\d_]*)?$/i,
                items: [
                    {
                        text: "Announcements",
                        to: { name: "announcements" },
                    },
                    { 
                        text: 'Add Announcement',
                        active: true,
                    },
                ],
                isSubmitted : false,
                isLoading : false,
                update : false,
                action : 'Add',
            };
        },
        components: {
            Layout,
            Breadcrumb,
            editAnnouncementMessageModal
        },
        computed: {
            ...mapGetters("authfack", [ "currentEntity" ]),
            editor() {
                return this.$refs.quillEditor.quill
            }
        },
        methods: {
            ...mapActions("userType", [ "fetchAllPreRegistrationByAdminUserTypes" ]),
            ...mapActions("announcements", [ "addAnnouncement", "editAnnouncement", "fetchAnnouncement" ]),
            disablePublishDates(date) {
                let currentDate = new Date();
                let currentYear = currentDate.getFullYear();
                let currentMonth = currentDate.getMonth();
                let currentDay = currentDate.getDate();
                return date < new Date(currentYear, currentMonth, currentDay);
            },
            disableExpiryDates(date) {
                let currentDate = new Date();
                if(this.announcementPublishDate){
                    currentDate = new Date(this.announcementPublishDate);
                }                 
                let currentYear = currentDate.getFullYear();
                let currentMonth = currentDate.getMonth();
                let currentDay = currentDate.getDate();
                return date < new Date(currentYear, currentMonth, currentDay);
            },
            disablePublishTime(time){
                let currentDate = new Date();
                let currentYear = currentDate.getFullYear();
                let currentMonth = currentDate.getMonth();
                let currentDay = currentDate.getDate();
                let currentHours = currentDate.getHours();
                let currentMinutes = currentDate.getMinutes() + 5;

                if(this.announcementPublishDate){
                   let announcementPublishDate = new Date(this.announcementPublishDate).getDate();
                   let announcementPublishMonth = new Date(this.announcementPublishDate).getMonth();
                    if(announcementPublishDate == currentDay && announcementPublishMonth == currentMonth){
                        return time < new Date(currentYear, currentMonth, currentDay, currentHours, currentMinutes);
                    }else{
                        return null;
                    }
                }
                return time < new Date(currentYear, currentMonth, currentDay, currentHours, currentMinutes);
            },
            disableExpiryTime(time){
                let currentDate = new Date();
                if(this.announcementPublishTime){
                    currentDate = new Date(this.announcementPublishTime);
                }
                let currentYear = currentDate.getFullYear();
                let currentMonth = currentDate.getMonth();
                let currentDay = currentDate.getDate();
                let currentHours = currentDate.getHours();
                let currentMinutes = currentDate.getMinutes() + 5;
                
                if(this.announcementPublishDate && this.announcementExpiryDate){
                   let announcementPublishDate = new Date(this.announcementPublishDate).getDate();
                   let announcementExpiryDate = new Date(this.announcementExpiryDate).getDate();
                    if(announcementExpiryDate > announcementPublishDate){
                        return null;
                    }else{
                        return time < new Date(currentYear, currentMonth, currentDay, currentHours, currentMinutes);
                    }
                }
                return time < new Date(currentYear, currentMonth, currentDay, currentHours, currentMinutes);
            },
            changeAnnouncementPublishAndExpirtDateString(){
                this.isSubmitted = false;
                this.invalidAnnouncementPublishDate = false;
                this.invalidAnnouncementPublishTime = false;
                this.invalidAnnouncementExpiryDate = false;
                this.invalidAnnouncementExpiryTime = false;
                
                if(this.announcementPublishDateString == 'customPublishDateTime'){
                   this.defaultPublishTime =  new Date((new Date).getTime() + 5 * 60000);
                }
                this.announcementPublishDate = null;
                this.announcementPublishTime = null;
                this.announcementExpiryDate = null;
                this.announcementExpiryTime = null;
            },
            changeAnnouncementExpiryDateString(){
                this.isSubmitted = false;
                this.invalidAnnouncementExpiryDate = false;
                this.invalidAnnouncementExpiryTime = false;
                if(this.announcementPublishTime){
                    let announcementPublishTime = new Date(this.announcementPublishTime);
                    this.defaultExpiryTime = new Date(announcementPublishTime.getTime() + 5 * 60000);
                }else{
                    this.defaultExpiryTime = new Date((new Date).getTime() + 5 * 60000);
                }  
                this.announcementExpiryDate = null;
                this.announcementExpiryTime = null;
            },
            changeAnnouncementPublishDate(){
                this.isSubmitted = false;
                this.invalidAnnouncementPublishDate = false;
                this.invalidAnnouncementPublishTime = false;
                this.invalidAnnouncementExpiryDate = false;
                this.invalidAnnouncementExpiryTime = false;

                this.defaultPublishTime =  new Date((new Date).getTime() + 5 * 60000);
                if(!this.announcementPublishDate) {
                    this.defaultExpiryTime = new Date((new Date).getTime() + 5 * 60000);
                }
                this.announcementPublishTime = null;
                this.announcementExpiryDate = null;
                this.announcementExpiryTime = null;
            },
            changeAnnouncementPublishTime(){
                this.isSubmitted = false;
                this.invalidAnnouncementPublishTime = false;
                if(!this.announcementPublishTime) {
                    this.defaultPublishTime =  new Date((new Date).getTime() + 5 * 60000);
                    this.defaultExpiryTime = new Date((new Date).getTime() + 5 * 60000);
                }else{
                    let announcementPublishTime = new Date(this.announcementPublishTime);
                    this.defaultExpiryTime = new Date(announcementPublishTime.getTime() + 5 * 60000);
                }
                this.announcementExpiryDate = null;
                this.announcementExpiryTime = null;
            },
            checkAnnouncementPublishTime(){
                let currentDateTime = new Date((new Date).getTime() + 5 * 60000);
                let announcementPublishDate = new Date(this.announcementPublishDate);
                let announcementPublishTime = new Date(this.announcementPublishTime);

                if(announcementPublishTime && currentDateTime > announcementPublishTime && announcementPublishDate.getDate() == currentDateTime.getDate()
                 && announcementPublishDate.getMonth() == currentDateTime.getMonth()){
                    this.announcementPublishTime = null;
                    this.defaultPublishTime =  new Date((new Date).getTime() + 5 * 60000);
                }
            },
            checkAnnouncementExpiryTime(){
                let currentDateTime = new Date((new Date).getTime() + 5 * 60000);
                let announcementExpiryDate = new Date(this.announcementExpiryDate);
                let announcementExpiryTime = new Date(this.announcementExpiryTime);
                
                if(announcementExpiryTime && currentDateTime > announcementExpiryTime && announcementExpiryDate.getDate() == currentDateTime.getDate()
                 && announcementExpiryDate.getMonth() == currentDateTime.getMonth()){
                    this.announcementExpiryTime = null;
                    if(this.announcementPublishTime){
                        let announcementPublishTime = new Date(this.announcementPublishTime);
                        this.defaultExpiryTime = new Date(announcementPublishTime.getTime() + 5 * 60000);
                    }else{
                        this.defaultExpiryTime = new Date((new Date).getTime() + 5 * 60000);
                    }
                }
            },
            changeAnnouncementExpiryDate(){
                this.isSubmitted = false;
                this.invalidAnnouncementExpiryDate = false;
                this.invalidAnnouncementExpiryTime = false;
            },
            changeAnnouncementExpiryTime(){
                this.isSubmitted = false;
                this.invalidAnnouncementExpiryTime = false;
            },
            validateDateTime(currentDate, dateTime, type){
                // console.log('currentDate req', currentDate);
                // console.log('dateTime req', dateTime);
                // console.log('type req', type);


                let currentDateString = moment(new Date(currentDate)).format('YYYY-MM-DD');
                let dateTimeString = moment(new Date(dateTime)).format('YYYY-MM-DD');

                // console.log('currentDateString ', currentDateString);
                // console.log('dateTimeString', dateTimeString);

                if(currentDateString == dateTimeString  && (type == 'publishTime' || type == 'expiryTime')){
                    currentDate = moment(currentDate).format('HH:mm');
                    dateTime = moment(dateTime).format('HH:mm');
                    if(currentDate > dateTime){
                        // console.log('currentDate req time', currentDate);
                        // console.log('dateTime req time', dateTime);

                        if(type == 'publishTime') this.invalidAnnouncementPublishTime = true;
                        if(type == 'expiryTime') this.invalidAnnouncementExpiryTime = true;
                        this.isLoading = false;
                        this.isSubmitted = false;
                        return true;
                    }
                }else if(currentDateString > dateTimeString){
                    // console.log('currentDate req time >>>>>>>>>>>.');
                    if(type == 'publishDate') this.invalidAnnouncementPublishDate = true;
                    if(type == 'expiryDate') this.invalidAnnouncementExpiryDate = true;
                    this.isLoading = false;
                    this.isSubmitted = false;
                    return true;
                }
                return false;
            },
            handleDateTimeFormat(date, time, utc){
                let dateTime = null;
                if(date && time){
                    let yearOfDate = date.getFullYear();
                    let monthOfDate = date.getMonth();
                    let dayOfDate = date.getDate();
                    let hoursOfTime = time.getHours();
                    let minutesOfTime = time.getMinutes();
                    let secondsOfTime = time.getSeconds();
                    dateTime = new Date(yearOfDate, monthOfDate, dayOfDate, hoursOfTime, minutesOfTime,secondsOfTime);
                    dateTime = utc ? moment.utc(dateTime).format('YYYY-MM-DD HH:mm:ss') : dateTime;
                }
                return dateTime;
            },
            checkUrlValidation(value){
                this.isSubmitted = false;
                this.invalidUrl = false;
                if (value && !this.regUrl.test(value)) {
                    this.invalidUrl = true;
                }
            },
            editAnnouncementValidation(){
                let currentDateTime = new Date();
                let publishDate = 
                this.announcementPublishDate && this.announcementPublishTime ? this.handleDateTimeFormat(this.announcementPublishDate, this.announcementPublishTime, false) 
                : this.handleDateTimeFormat(currentDateTime, currentDateTime, false);
                let expiryDate = this.handleDateTimeFormat(this.announcementExpiryDate, this.announcementExpiryTime, false);

                console.log('currentDate', currentDateTime);
                console.log('publishDate', publishDate);
                console.log('expiryDate', expiryDate);

                if((publishDate <= currentDateTime && expiryDate >= currentDateTime) || (!expiryDate && currentDateTime > publishDate)){
                    this.$bvModal.show("editAnnouncementMessageModal");
                    return true;
                }
                return false;
            },
            changeToEdit(){
                this.isSubmitted = false;
            },
            onSubmit(){
                this.isSubmitted = true;
                this.isLoading = true;
                let currentDate = new Date();
                let { title, description, url, userTypes, urgent, pinned, announcementPublishDateString, 
                    announcementPublishDate, announcementPublishTime, announcementExpiryDateString, 
                    announcementExpiryDate, announcementExpiryTime, currentEntity, 
                    addAnnouncement, editAnnouncement, update} = this;


                if(update){
                    let editAnnouncementValidation = this.editAnnouncementValidation();
                    if(editAnnouncementValidation) return;
                }
                let announcementPublishDateValidation = announcementPublishDateString != 'immediately' ? this.validateDateTime(currentDate, announcementPublishDate, 'publishDate') : false;
                let announcementPublishTimeValidation = announcementPublishDateString != 'immediately' ? this.validateDateTime(currentDate, announcementPublishTime, 'publishTime') : false;
                let announcementExpiryDateValidation = announcementExpiryDateString != 'never' ? this.validateDateTime(currentDate, announcementExpiryDate, 'expiryDate') : false;
                let announcementExpiryTimeValidation = announcementExpiryDateString != 'never' ? this.validateDateTime(currentDate, announcementExpiryTime, 'expiryTime') : false;

                if(announcementPublishDateValidation || announcementPublishTimeValidation || 
                announcementExpiryDateValidation || announcementExpiryTimeValidation) return ;

                let publishDate = 
                announcementPublishDate && announcementPublishTime ? this.handleDateTimeFormat(announcementPublishDate, announcementPublishTime, true) 
                : this.handleDateTimeFormat(currentDate, currentDate, true);
                let expiryDate = this.handleDateTimeFormat(announcementExpiryDate, announcementExpiryTime, true);

                let data = {
                    entity_id : currentEntity.id,
                    server_name : process.env.VUE_APP_SERVER_NAME,
                    title : title,
                    description : JSON.stringify(description),
                    url : url,
                    clear_url : url ? 0 : 1,
                    urgent : urgent ? 1 : 0,
                    is_pinned : pinned ? 1 : 0,
                    userTypeId : userTypes,
                    immediately : announcementPublishDateString == 'immediately' ? 1 : 0,
                    publish_date : publishDate,
                    expiry_date : announcementExpiryDateString != 'never' ? expiryDate : null ,
                }

                // console.log('dataaaaa', data);

                if(update){
                    editAnnouncement({
                        id : this.announcementId,
                        data : data,
                    }).then(()=>{
                        // console.log('resss', res);
                        this.$router.push({ path: `/announcements` });
                    }).catch((e)=>{
                        console.log('e', e);
                    });
                }else{
                    addAnnouncement(data).then(()=>{
                        // console.log('resss', res);
                        this.$router.push({ path: `/announcements` });
                    }).catch((e)=>{
                        console.log('e', e);
                    });
                }  
            },
        },
        async beforeMount() {
            await this.fetchAllPreRegistrationByAdminUserTypes({
                method : 'PRE_REGISTERED_BY_ADMIN'
            }).then((data)=>{
                this.userTypesOptions = data.data;
                this.userTypesLoading = false;
            });

            if (this.$route.query.id) {
                this.items[1].text = 'Edit Announcement';
                this.update = true;
                this.isSubmitted = true;
                this.action = 'Edit';
                await this.fetchAnnouncement(this.$route.query.id).then( (data) => {
                    // console.log('Announcement', data);
                    this.announcementId = data.id;
                    this.title = data.title;
                    this.description = JSON.parse(data.description);
                    this.urgent = data.urgent  ? true : false;
                    this.url = data.url;
                    this.pinned = data.is_pinned  ? true : false;
                    if(data.userTypes){
                        data.userTypes.map((userType)=>{
                            this.userTypes.push(userType.id);
                        });
                    }
                    let publishDate = new Date(data.publish_date);
                    let expiryDate = data.expiry_date ? new Date(data.expiry_date) : null;
                    let createdAt = new Date(data.created_at);

                    // console.log('publishDate', publishDate);
                    // console.log('expiryDate', expiryDate);
                    // console.log('createdAt', createdAt);

                    if(publishDate == createdAt){
                        this.announcementPublishDateString = 'immediately';
                    }else{
                        this.announcementPublishDateString = 'customPublishDateTime';
                        this.announcementPublishDate = publishDate;
                        this.announcementPublishTime = publishDate;
                    }

                    if(!expiryDate){
                        this.announcementExpiryDateString = 'never';
                    }else{
                        this.announcementExpiryDateString = 'customExpiryDateTime';
                        this.announcementExpiryDate = expiryDate;
                        this.announcementExpiryTime = expiryDate;
                    }

                    this.disablePublishTime();
                    this.disableExpiryTime();
                    this.disablePublishDates();
                    this.disableExpiryDates();
                    
                });
                this.isSubmitted = true;
            }
        },
    };
</script>

<style lang="scss">
input.md-input::placeholder{
color: #606060!important;
}
.publish-label {
    position: relative;
}
.pre-reg-datepicker.mx-datepicker.date-with-value {
    input.mx-input{
        
        padding-top: 20px!important;
    }
}
.announcement-publish-time {
    position: relative;
}
span.date-time-labelOne {
     top: 5px; 
    /* bottom: 10px; */
    color: var(--Main-Button, #103F5E);
    font-family: Lato;
    font-size: 12px;
    font-style: normal;
    font-weight: 700;
    line-height: 17px;
    letter-spacing: 0.25px;
    position: absolute;
    /* z-index: 99999; */
    z-index: 2;
    padding-left: 12px;
    padding-bottom: 5px!important;
    margin-bottom: 5px!important;
}
.pre-reg-datepicker.mx-datepicker{
    width: 200px!important;
    
}
.mr-15.publish-label {
    position: relative;
} 
.d-flex.custom-radios-group.custom-radios {
    display:flex!important;
    
    
}
.date-radios{
    display: flex;
    align-items: center;
    //////////////
    input#customPublishDateTime{
        margin-left: 44px;
        position: relative;
        margin-right:16px;
        
    }
    input#customExpiryDateTime{
       margin-left: 44px;
        position: relative;
        margin-right:16px; 
    }

      input[type='radio']:after {
        width: 20px;
        height: 20px;
        border-radius: 15px;
        position: absolute;
        top: -2px;
        left: -2px;
        /* margin-right: 16px; */
        background-color: #C7C7C7;
        content: "";
        display: inline-block;
        visibility: visible;
        
    }
    input[type='radio']:checked:before {
         width: 12px;
        height: 12px;
        border-radius: 50%;
        top: 2px;
        left: 2px;
        background-color: #103F5E;
        z-index: 2;
        content: "";
        position: absolute;
    }

   input[type="radio"]:checked+label {
        color: #103F5E!important;
        font-family: Lato;
        font-size: 16px!important;
        font-style: normal!important;
        font-weight: 700!important;
        line-height: normal!important;
        letter-spacing: 0.25px!important;
        margin-top: 10px;
    }
    input[type="radio"]+label {
        color: var(--787878, #787878);
        font-family: Lato;
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 17px; /* 106.25% */
        letter-spacing: 0.25px;
        margin-top: 10px;
    }
    
    input#immediately{
        position: relative;
        margin-right:16px;
        
    }
    input#never{
       position: relative;
        margin-right:16px; 
    }
}

svg.vue-treeselect__control-arrow{
    fill:#636161!important;

}
.custom-switch.b-custom-control-lg .custom-control-label::before{
    background: #D1D1D1!important;
}

</style>
  
<style lang="scss" scoped>
    .addAnnouncement-form {
        min-height: 693px !important;
        background-color: white;
        padding : 38px 38px 38px 38px;
        border-radius: 8px;
        margin-top: 28px;
    }
    .announcement-notes{

        color: rgba(96, 96, 96, 0.87);
        font-family: Lato;
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 17px; /* 106.25% */
        letter-spacing: 0.25px;
        // opacity: 0.8;
        width: 416px !important;
        margin-top: 16px;
        // margin-bottom: 16px;
         //height: 124px;
        flex-shrink: 0;
        // border-radius: 4px;
        background: #F2F2F2!important;
        resize: none;
    }

    .urgent-announcement{
        // padding: 18px 20px 18px 22px;
        width: 415px;
        height: 55px;
        flex-shrink: 0;
        border-radius: 4px;
        background: #F2F2F2;
        display: flex;
        position: relative;

      .label {
        color: var(--787878, #787878);
        font-family: Lato;
        font-size: 16px;
        font-style: normal;
        font-weight: 700;
        line-height: normal;
        margin-top: 18px;
        margin-left: 20px;
        margin-right: 171px;
      }

      .announcement-switch{
        margin-top: 14px;
      }
    }

    .mt-16{
        margin-top: 16px !important;
    }
    .mt-5{
        margin-top: 5px !important;
    }

    .announcement-seperator-line{
        height:1px;
        margin:32px 0px 0px 0px;
        background: #000000;
        opacity: 0.08;
    }

    .announcement-date-titles{
        color: #787878;
        font-family: Lato;
        font-size: 16px;
        font-style: normal;
        font-weight: 700;
        line-height: normal;
        letter-spacing: 0.25px;
        margin-top: 32px;
    }

    .submit-action{
        margin-top: 63px;
        // margin-left: -17px;
        .add-announcement-btn{
            border-radius: 18.5px;
            width:151px;
            height:37px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Lato';
            font-style: normal;
            font-weight: 500;
            font-size: 16px;
            line-height: 17px;
            /* identical to box height, or 106% */

            text-align: center;
            letter-spacing: 0.25px;

            color: #FFFFFF

        }
    }   

    .mr-15{
        margin-right: 15px;
    }

    .mr-24{
        margin-right: 24px;
    }

    .mt-14{
        margin-top: 14px;
    }
    .ml-21{
        margin-left: 21px;
    }

    .custom-editor-wrapper {
        border: 1px solid #ccc;
        padding: 4px;
        margin: 1rem;
        max-width: 640px;
        border-radius: 4px;
        box-shadow: 0 3px 0px -1px rgba(0, 0, 0, .05);
        background-color : red;
    }

    // .date-time-label{
    //     position: absolute;
    //     margin-left: 20px;
    //     margin-top: 9px;
    //     z-index: 2;
    //     color: #103f5e;
    //     font-size: 12px;
    //     opacity: 0.8;
    //     font-family: "Lato";
    //     font-weight: 700;
    //     font-style: normal;
    //     line-height: 17px;
    //     letter-spacing: 0.25px;
    //     opacity:0.8;
    // }
    // .date-time-label{
    //     margin-top: 5px;
    // }

    .disabledOpacity{
        opacity: 0.4;
    }
    .mb-34{
        margin-bottom: 34px !important;
    }

    .is-invalid {
        border: 1.5px solid #f46a6a!important;
        border-radius: 4px;
    }

    .announcement-error-message{
        margin-top: 8px;
        margin-left: 20px;
        width:160px;
        .error-value {
            font-family: 'Lato';
            font-style: normal;
            font-weight: 700!important;
            font-size: 14px!important;
            line-height: 19px!important;
            /* identical to box height, or 136% */
            padding-left: 0px!important;
            letter-spacing: 0.25px!important;

            /* #F46A6A */

            color: #F46A6A!important;
        }
    }

</style>
