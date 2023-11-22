<template>
    <b-modal @hide="closeCropImageModal" id="cropImageModal" class="popover-modal" hide-header hide-footer no-close-on-esc scrollable ref="cropImageModal">

        <div class="d-flex modal-title-head">        
            <div class="title-head">
                <p style="text-align:center">Add {{ type }}</p>
            </div>
            <svg class="closeAddLogoModal"  @click="closeCropImageModal" width="22"
                height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"> 
                <path d="M11 0C4.91333 0 0 4.91333 0 11C0 17.0867 4.91333 22 11 22C17.0867 22 22 17.0867 22 11C22 4.91333 17.0867 0 11 0ZM16.5978 14.7156C17.1111 15.2289 17.1111 16.06 16.5978 16.5733C16.3289 16.8422 16.0111 16.9644 15.6689 16.9644C15.3267 16.9644 14.9844 16.8422 14.74 16.5733L11.0733 12.9067L7.38222 16.5733C7.11333 16.8422 6.79556 16.9644 6.45333 16.9644C6.11111 16.9644 5.76889 16.8422 5.52444 16.5733C5.01111 16.06 5.01111 15.2289 5.52444 14.7156L9.21556 11.0244L5.52444 7.35778C5.01111 6.84444 5.01111 6.01333 5.52444 5.5C6.03778 4.98667 6.86889 4.98667 7.38222 5.5L11.0733 9.19111L14.7644 5.5C15.2778 4.98667 16.1089 4.98667 16.6222 5.5C17.1356 6.01333 17.1356 6.84444 16.6222 7.35778L12.9311 11.0489L16.5978 14.7156Z" 
                fill="#F46A6A"/>
            </svg>
        </div>
        <div class="content-cont">
            <p  v-if="croppedFileError" class="cropped-logo-note-text-error"> {{ errorMessage }} </p>
            <p v-else class="cropped-logo-note-text" > <b>Note: </b> {{ message }}</p>
            <vue-anka-cropper :options=options @cropper-saved="croppedImage" @cropper-error="croppedImageError"
                @cropper-file-selected="croppedImageSelected"/>
        </div>
    </b-modal>
</template>
<script>
    import { mapActions } from "vuex";
    import vueAnkaCropper from 'vue-anka-cropper'
    export default {
        name: 'cropImage',
        data () {
            return{
                croppedFileError : false,
                options : {
                    aspectRatio: this.ratio,
                    closeOnSave: true,
                    cropArea: this.area,
                    croppedHeight: 400,
                    croppedWidth: 400,
                    cropperHeight: false,
                    dropareaMessage: '',
                    frameLineDash: [5,3],
                    frameStrokeColor: 'rgba(255, 255, 255, 0.8)',
                    handleFillColor: 'rgba(255, 255, 255, 0.2)',
                    handleHoverFillColor: 'rgba(255, 255, 255, 0.4)',
                    handleHoverStrokeColor: 'rgba(255, 255, 255, 1)',
                    handleSize: 10,
                    handleStrokeColor: 'rgba(255, 255, 255, 0.8)',
                    layoutBreakpoint: 850,
                    maxCropperHeight: 768,
                    maxFileSize: 2048000,
                    overlayFill: 'rgba(0, 0, 0, 0.5)',
                    previewOnDrag: false,
                    previewQuality: 0.65,
                    resultQuality: 1,
                    resultMimeType: 'image/jpeg',
                    selectButtonLabel: 'Select an Image',
                    showPreview: false,
                    skin: 'light',
                    uploadData: {},
                    uploadTo: false
                },
            }
        },
        props : ['area', 'message', 'errorMessage', 'type', 'ratio'],
        components: {vueAnkaCropper},
        methods: {
            ...mapActions("entity", ["fetchCropImageData"]),
            croppedImage(data){
                this.$emit('croppedImageEvent', data);
                // this.fetchCropImageData(data);
                this.$bvModal.hide("cropImageModal");
            },
            croppedImageError(){
                this.croppedFileError = true;
            },
            croppedImageSelected(){
                this.croppedFileError = false;
                setTimeout(() => {
                    var el = document.querySelector('.vueAnkaCropper .ankaCropper .ankaCropper__navigation .ankaCropper__saveButton');
                    el.innerHTML = "Add";
                    console.log(el);
                },10);
            },
            closeCropImageModal(){
                this.$bvModal.hide('cropImageModal');
                this.$emit('closeCroppedImageModal');
            },
        },
    }
</script>

<style lang="scss">
    div#cropImageModal{
        // background: #F3F3F3;
        border-radius: 26px;
        div#cropImageModal___BV_modal_content_ {
            width:491px;
            // height: 200px;
            // position: absolute;
            margin-top: 100px !important;
            // left: 30px;
            border-radius: 26px;
        }
        .modal-content .modal-body {
            padding: 40px 40px 40px 40px !important;     
            // border-radius: 26px;

            .modal-title-head{
                text-align: center;
                .title-head {
                    font-family: 'Lato';
                    font-style: normal;
                    font-weight: 700;
                    font-size: 17px;
                    line-height: 20px;
                    margin:0px auto 40px auto;
                    color: #000000;
                    p{
                        font-family: 'Lato';
                        font-style: normal;
                        font-weight: 700;
                        font-size: 17px;
                        line-height: 20px;
                    }
                }
            }

            .closeAddLogoModal{
                // margin-top: 37px;
                // margin-right: 33px;
                cursor: pointer;  
            }


            .cropped-logo-note-text {
                width: 372px;
                font-family: 'Lato';
                font-style: normal;
                font-weight: 700;
                font-size: 12px;
                line-height: 17px;
                text-align: center;
                letter-spacing: 0.25px;
                color: #8D8D8D;
                // margin-left: 59px;
                // margin-bottom: 32px;
                margin: auto;

            }

            .cropped-logo-note-text-error {
                width: 372px;
                font-family: "Lato";
                font-weight: 400;
                font-size: 12px;
                line-height: 17px;
                letter-spacing: 0.25px;
                color: red;
                margin: auto;
                // margin-top: 6px;
                // margin-bottom: 20px;
                text-align: center;
                margin: auto;

            }

            .ankaCropper__navigation {
                margin-bottom: 20px !important;
            }
        }

    .ankaCropper {
        margin-top: 32px;
        background: #e3eaf0;
        border-radius: 3px;
        box-shadow: 0 0 20px rgba(0, 0, 0, 0.1), 3px 3px 5px rgba(0, 0, 0, 0.3);
        position: relative;
        overflow: hidden;
        font-family: Avenir, Helvetica, 'Helvetica Neue', Arial, sans-serif;
        font-size: 16px;
        a {
            text-decoration: none;
        }
    }
    .ankaCropper__droparea {
        text-align: center;
        margin: 2em;
        padding: 2em;
    }
    .ankaCropper__selectButton {
        border: none;
        padding: 10px 20px;
        margin: 10px;
        border-radius: 3px;
        cursor: pointer;
        transition: all 0.3s;
        border-radius: 16.6275px;
    }
    .ankaCropper__navigation {
        padding: 12px;
        border-radius: 3px;
        box-shadow: 0 2px 3px rgba(0, 0, 0, 0.15);
    }
    .ankaCropper__navButton {
        border-radius: 3px;
        display: inline-block;
        padding: 4px 8px 8px 8px !important;
        width: 33px; 
        height: 33px;
        margin-right: 10px;
        box-shadow: 0 0 4px rgba(0, 0, 0, 0.15), 1px 1px 2px rgba(0, 0, 0, 0.25);
    }
    .ankaCropper__saveButton {
        border-radius: 16.6275px;
        float: right;
        padding: 8px 20px;
        display: inline-block;
        height: 36px;
        box-shadow: 0 0 4px rgba(0, 0, 0, 0.15), 1px 1px 2px rgba(0, 0, 0, 0.25);
        font-size: 14px;
        color: #fff;
        background-color: #103F5E;
        border-color: #103F5E;
        svg {
            display: none;
            // vertical-align: bottom;
        }
    }
    .ankaCropper__mainArea {
        margin: 12px;
        box-sizing: border-box;
        overflow: hidden;
        text-align: center;
    }
    .ankaCropper__previewArea {
        display: flex;
        justify-content: center;
        align-items: center;
    }
    /***************************/
    /*        SKINS            */
    /***************************/
    .ankaCropper.light {
        background: #e3eaf0;
        color: #0f1114;
        .ankaCropper__droparea {
            border: dashed 2px #103F5E;
        }
        .ankaCropper__selectButton, .ankaCropper__saveButton {
            background: #103F5E;
            color: #fff;
            &:hover {
                background: #103F5E;
            }
        }
        .ankaCropper__navigation {
            background: #e8f2fa;
        }
        .ankaCropper__navButton {
            svg { stroke: #0f1114; }
        }
        .ankaCropper__navButton:hover {
            background: #fff;
        }
    }        
    }


    </style>