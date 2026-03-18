'use client';
export default function ContactForm() {
  return <div dangerouslySetInnerHTML={{ __html: `<section class="contact-position-checker contact_form_section pt-200 pb-200 pt-100-mob pb-100-mob bg--dark clipped-bottom clipped-top radius-80 radius-32-mob ov--hidden" id="contact-form">
    <div class="container">
        <div class="txt txt--caption-m color--white-light uppercase fw-600 isview slidetop scramble">
           Contáctanos        </div>
        <h2 class="title title--xl mt-16 color--white mw1040 nobr-mob isview textslide trd02">¿Tienes un proyecto en mente? <br />
<span>Hablemos</span></h2>
    </div>
    <div class="mt-40 mt-48-mob contact_form_wrap">
        <div class="container">
            <div class="flex v--stretch h--between flex--block-mob">
                <form action="/?form-action=request" autocomplete="off" class="contact-form">
                    <div class="relative">
                        <div class="flex h--wrap v--start h--between row-gap-32 row-gap-24-mob form_wrap">
                            <input type="hidden" name="g-recaptcha-response">
                            <input type="hidden" name="action" value="validate_captcha">
                            <input type="hidden" name="form_type" value="1">
                            <input type="hidden" name="source_page" value="https://phenomenonstudio.com/">                            <div class="input-wrap w50 isview slidetop">
                                <div class="txt txt--control-s color--white-light uppercase fw-600">
                                    Your Nombre                                </div>
                                <input type="text" name="your_name" placeholder=" " class="required" data-max-length="40" data-pattern="[A-Za-z]">
                                <p>Ingresa tu nombre <sup>*</sup></p>
                            </div>
                            <div class="input-wrap w50 isview slidetop">
                                <div class="txt txt--control-s color--white-light uppercase fw-600">
                                    Your Correo                                </div>
                                <input type="text" name="your_email" placeholder=" " class="required email" data-pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,15}$" data-message-error="Your Correo is invalid">
                                <p>Ingresa tu email <sup>*</sup></p>
                            </div>
                            <div class="input-wrap isview slidetop">
                                <div class="txt txt--control-s color--white-light uppercase fw-600">
                                    Mensaje                                </div>
                                <textarea name="your_text" class="max-length" placeholder=" " data-max-length="1000"></textarea>
                                <p>Cuéntanos sobre tu proyecto</p>
                            </div>
                            <div class="attach_wrap mt--8 mt-0-mob isview slidetop">
                                <input type="file" accept=".jpg, .png, .webp, .doc, .docx, .pdf, .csv, .xlsx" id="attach_1" class="attach_input" multiple="" name="files_arr[]">
                                <label for="attach_1" class="btn btn--white-light hover--dark-light clip"><span><b>Adjuntar archivo</b></span></label>
                                <div id="inner_1" class="attach_inner"></div>
                                <div class="file-err err fe1">Puedes subir máximo 5 archivos</div>
                                <div class="file-err err fe2">Algunos archivos no se cargaron, tamaño máximo - 5 MB</div>
                            </div>
                            <div class="budget_wrap mt-8-mob isview slidetop">
                                <div class="txt txt--control-s color--white-light uppercase fw-600">
                                    Tu presupuesto para este proyecto?                                </div>
                                <div class="budgets flex v--start h--start h--wrap mt-20 gap-8">
                                                                        <input type="radio" id="budget_1" name="budget" class="custom-validate budget" data-validate-key="budget" value="up to $10k">
                                    <label for="budget_1" class="btn btn--label">hasta 10k$</label>
                                                                        <input type="radio" id="budget_2" name="budget" class="custom-validate budget" data-validate-key="budget" value="$10-$20k">
                                    <label for="budget_2" class="btn btn--label">$10-$20k</label>
                                                                        <input type="radio" id="budget_3" name="budget" class="custom-validate budget" data-validate-key="budget" value="$20-$50k">
                                    <label for="budget_3" class="btn btn--label">$20-$50k</label>
                                                                        <input type="radio" id="budget_4" name="budget" class="custom-validate budget" data-validate-key="budget" value="$50-$100k">
                                    <label for="budget_4" class="btn btn--label">$50-$100k</label>
                                                                        <input type="radio" id="budget_5" name="budget" class="custom-validate budget" data-validate-key="budget" value=">$100k">
                                    <label for="budget_5" class="btn btn--label">>$100k</label>
                                                                    </div>
                            </div>
                            <div class="btn_wrap flex v--center h--start pt-8 flex--block-mob isview slidetop w-full-mob">
                                <button class="btn btn--orange btn--lg-desk arr fullw-mob hover--white"><span><b>Enviar</b></span></button>
                                <div class="txt txt--control-m color--white-light uppercase fw-600 mt-24-mob text--center-mob">
                                    <p>Al hacer clic aceptas los <a href="/terms-of-use/">Términos de Servicio</a> y la<br />
<a href="/privacy-policy/">Política de Privacidad</a></p>
                                </div>
                            </div>
                        </div>
                        <div class="form_state text--center success type-1 color--white bg--dark">
                            <div class="icon icon--xs">
                                <img class="" src="/images/circle-check-svgrepo-com-1.svg" alt="Icon - circle-check-svgrepo-com 1" loading="lazy" decoding="async" style="">                            </div>
                            <div class="title title--m mt-24">
                                <span>Gracias</span> for taking time to reachout!                            </div>
                            <div class="txt txt--l mt-12 color--white-light">
                                Stay connected with us by subscribing to our LinkedIn account. By following, you’l be the first to hear about our latest updates, news, and exciting development. We look forward to sharing our journey with you!                            </div>
                            <div class="btn_wrap mt-24 w-full-mob">
                                <a href="https://www.linkedin.com/company/phenomenonstudio/" target="_blank" rel="nofollow" class="btn btn--orange hover--white btn--lg-desk">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 16 17" fill="none">
                                        <path d="M13.8661 9.82749V14.3671H11.3513V10.1315C11.3513 9.06751 10.9876 8.34136 10.0773 8.34136C9.3824 8.34136 8.96887 8.83073 8.78694 9.30411C8.7206 9.47335 8.70352 9.7089 8.70352 9.94579V14.3671H6.18784C6.18784 14.3671 6.22172 7.19341 6.18784 6.45016H8.70327V7.57236C8.69817 7.58075 8.69154 7.5898 8.68674 7.59794H8.70327V7.57236C9.03747 7.03368 9.63432 6.26417 10.9702 6.26417C12.6254 6.26414 13.8661 7.3957 13.8661 9.82749ZM3.55633 2.63379C2.69572 2.63379 2.13281 3.22454 2.13281 4.00139C2.13281 4.76131 2.67944 5.36998 3.52294 5.36998H3.53975C4.41703 5.36998 4.96261 4.76142 4.96261 4.00139C4.94608 3.22454 4.41703 2.63379 3.55633 2.63379ZM2.28222 14.3671H4.79695V6.45016H2.28222V14.3671Z" fill="currentColor" fill-opacity="0.4"/>
                                    </svg>
                                    <span><b>Síguenos</b></span>
                                </a>
                            </div>
                        </div>
                        <div class="form_state text--center success type-2 color--white bg--dark">
                            <div class="icon icon--xs">
                                <img class="" src="/images/circle-check-svgrepo-com-1.svg" alt="Icon - circle-check-svgrepo-com 1" loading="lazy" decoding="async" style="">                            </div>
                            <div class="title title--m mt-24">
                                <span>Gracias</span> for taking time to reachout!                            </div>
                            <div class="txt txt--l mt-12 color--white-light">
                                We’d love to hear more about your project! Feel free to schedule a call using the link provided. This will help us better understand your vision and ensure we’re aligned on all the details.                            </div>
                            <div class="btn_wrap mt-24 w-full-mob">
                                <a href="https://calendly.com/hello-phenomenon-studio/30min" target="_blank" rel="nofollow" class="btn btn--orange hover--white arr btn--lg-desk"><span><b>Reservar Llamada</b></span></a>
                            </div>
                        </div>
                    </div>
                </form>
                <div class="contacts ov-hidden">
                                        <div class="contact_wrap color--white flex fd--column isview slidetop">
                        <div class="title title--s nobr-mob">¿Tienes un proyecto que <br>discutir?</div>
                        <div class="contact flex v--stretch h--between mt-auto mt-32-mob">
                            <img class="radius-6 photo" src="/images/ksenia.jpg" alt="Image - ksenia" loading="lazy" decoding="async" style="aspect-ratio:0.75555555555556">                            <div class="bio flex fd--column v--start">
                                                                    <a href="https://www.linkedin.com/in/kseniia-shalia-a21921240/" target="_blank" rel="nofollow" class="soc"><img src="/images/linkedin-alt.svg" loading="lazy" decoding="async" alt=""></a>
                                                                <div class="txt txt--m">
                                    Kseniia Shalia                                </div>
                                <div class="txt txt--s color--white-light">
                                    Account Executive                                </div>
                                <div class="email_wrap flex v--start h--start gap-8 mt-10 pt-8">
                                    <div class="copy_wrap">
                                        <img src="/images/copy.svg" loading="lazy" decoding="async" data-text="hello@phenomenon-studio.com" alt="" class="copyme">
                                    </div>
                                    <a href="mailto:hello@phenomenon-studio.com" class="btn btn--simple"><span>hello@phenomenon-studio.com</span></a>
                                </div>
                            </div>
                        </div>
                    </div>
                                        <div class="contact_wrap color--white flex fd--column isview slidetop">
                        <div class="title title--s nobr-mob">¿Tienes una colaboración en <br>mente?</div>
                        <div class="contact flex v--stretch h--between mt-auto mt-32-mob">
                            <img class="radius-6 photo" src="/images/polina.jpg" alt="Image - polina" loading="lazy" decoding="async" style="aspect-ratio:0.75555555555556">                            <div class="bio flex fd--column v--start">
                                                                    <a href="https://www.linkedin.com/in/polina-chebanova/" target="_blank" rel="nofollow" class="soc"><img src="/images/linkedin-alt.svg" loading="lazy" decoding="async" alt=""></a>
                                                                <div class="txt txt--m">
                                    Polina Chebanova                                </div>
                                <div class="txt txt--s color--white-light">
                                    Co-Founder & CPO                                </div>
                                <div class="email_wrap flex v--start h--start gap-8 mt-10 pt-8">
                                    <div class="copy_wrap">
                                        <img src="/images/copy.svg" loading="lazy" decoding="async" data-text="polina@phenomenon-studio.com" alt="" class="copyme">
                                    </div>
                                    <a href="mailto:polina@phenomenon-studio.com" class="btn btn--simple"><span>polina@phenomenon-studio.com</span></a>
                                </div>
                            </div>
                        </div>
                    </div>
                                    </div>
            </div>
        </div>
    </div>
</section>
</main>
` }} />;
}
