<script setup>
import { ChevronRightIcon } from '@heroicons/vue/20/solid';
import { CheckBadgeIcon } from '@heroicons/vue/24/solid';
</script>

<script>
export default {
  data() {
    return {
      activeSection: ''
    }
  },
  methods: {
    handleScroll() {
      const sections = ['whoweare', 'vision', 'mission', 'howtouse'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
          const { top, bottom } = section.getBoundingClientRect();
          if (scrollPosition >= top + window.scrollY && scrollPosition <= bottom + window.scrollY) {
            this.activeSection = sectionId;
          }
        }
      });
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll);
    this.handleScroll();
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  }
}
</script>

<template ref="information">
  <div class="max-w-[1800px] mx-auto px-6 lg:px-16 py-20 bg-white">
    <div id="info" class="relative">
      
      <!-- Background SVG pattern -->
      <div class="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <svg
          class="absolute left-[max(50%,25rem)] top-0 h-[64rem] w-[128rem] -translate-x-1/2 stroke-gray-100 [mask-image:radial-gradient(64rem_64rem_at_top,white,transparent)]"
          aria-hidden="true">
          <defs>
            <pattern id="e813992c-7d03-4cc4-a2bd-151760b470a0" width="200" height="200" x="50%" y="-1"
              patternUnits="userSpaceOnUse">
              <path d="M100 200V.5M.5 .5H200" fill="none" />
            </pattern>
          </defs>
          <svg x="50%" y="-1" class="overflow-visible fill-gray-50/50">
            <path d="M-100.5 0h201v201h-201Z M699.5 0h201v201h-201Z" stroke-width="0" />
          </svg>
          <rect width="100%" height="100%" stroke-width="0" fill="url(#e813992c-7d03-4cc4-a2bd-151760b470a0)" />
        </svg>
      </div>

      <div class="text-center mb-20">
        <h2 class="text-indigo-600 font-bold uppercase tracking-wider text-sm lg:text-base">Eşyan Kampüste</h2>
        <p class="text-4xl lg:text-6xl font-extrabold text-gray-900 mt-3">Biz Kimiz & Ne Yapıyoruz?</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        <div class="hidden lg:block lg:col-span-2 sticky top-28 pl-2">
          <ol class="border-s-2 border-indigo-100/80 space-y-6">
            <li class="relative py-1.5">
              <div class="absolute -left-[11px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 transition-all duration-300"
                :class="activeSection === 'whoweare' ? 'border-indigo-600 bg-indigo-600 ring-4 ring-indigo-100' : 'border-gray-300 bg-white'">
              </div>
              <a href="#whoweare" class="pl-8 block text-base font-semibold transition-colors duration-200"
                :class="activeSection === 'whoweare' ? 'text-indigo-600 font-extrabold text-lg' : 'text-gray-500 hover:text-gray-900 bg-white'">
                Biz Kimiz?
              </a>
            </li>
            
            <li class="relative py-1.5">
              <div class="absolute -left-[11px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2  transition-all duration-300"
                :class="activeSection === 'vision' ? 'border-indigo-600 bg-indigo-600 ring-4 ring-indigo-100' : 'border-gray-300 bg-white'">
              </div>
              <a href="#vision" class="pl-8 block text-base font-semibold transition-colors duration-200"
                :class="activeSection === 'vision' ? 'text-indigo-600 font-extrabold text-lg' : 'text-gray-500 hover:text-gray-900'">
                Vizyonumuz
              </a>
            </li>

            <li class="relative py-1.5">
              <div class="absolute -left-[11px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2  transition-all duration-300"
                :class="activeSection === 'mission' ? 'border-indigo-600 bg-indigo-600 ring-4 ring-indigo-100' : 'border-gray-300 bg-white'">
              </div>
              <a href="#mission" class="pl-8 block text-base font-semibold transition-colors duration-200"
                :class="activeSection === 'mission' ? 'text-indigo-600 font-extrabold text-lg' : 'text-gray-500 hover:text-gray-900 '">
                Misyonumuz
              </a>
            </li>

            <li class="relative py-1.5">
              <div class="absolute -left-[11px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2  transition-all duration-300"
                :class="activeSection === 'howtouse' ? 'border-indigo-600 bg-indigo-600 ring-4 ring-indigo-100' : 'border-gray-300 bg-white'">
              </div>
              <a href="#howtouse" class="pl-8 block text-base font-semibold transition-colors duration-200"
                :class="activeSection === 'howtouse' ? 'text-indigo-600 font-extrabold text-lg' : 'text-gray-500 hover:text-gray-900 bg-white'">
                Nasıl Kullanılır?
              </a>
            </li>
          </ol>
        </div>

        <!-- 2. Middle Content Column (4 cols) -->
        <div class="lg:col-span-4 space-y-24">
          
          <!-- Biz Kimiz Section -->
          <section id="whoweare" class="scroll-mt-32">
            <div class="flex items-center gap-2 mb-3">
              <span class="text-2xl font-bold text-indigo-600">#</span>
              <h3 class="text-2xl lg:text-3xl font-extrabold text-gray-900">Biz Kimiz?</h3>
            </div>
            <div class="h-1.5 w-12 bg-indigo-600 rounded mb-6"></div>
            <p class="text-gray-600 leading-relaxed text-base lg:text-lg">
              Bu projeyle, üniversite öğrencileri olarak kampüs hayatımızda kaybettiğimiz eşyaları kolayca bulabileceğimiz ve ihtiyaç fazlası eşyalarımızı güvenle takas edebileceğimiz bir platform yaratmayı amaçlıyoruz. Amacımız, hem kaybolan eşyaların sahiplerine ulaşmasını sağlamak hem de öğrenciler arasında ekonomik ve çevresel açıdan faydalı bir takas kültürü oluşturmak.
            </p>
          </section>

          <!-- Vizyonumuz Section -->
          <section id="vision" class="scroll-mt-32">
            <div class="flex items-center gap-2 mb-3">
              <span class="text-2xl font-bold text-indigo-600">#</span>
              <h3 class="text-2xl lg:text-3xl font-extrabold text-gray-900">Vizyonumuz</h3>
            </div>
            <div class="h-1.5 w-12 bg-indigo-600 rounded mb-6"></div>
            <p class="text-gray-600 leading-relaxed text-base lg:text-lg">
              Üniversite Kampüslerinde kayıp eşyalar ve takas işlemleri için güvenilir, etkili ve yaygın bir çözüm sunarak, öğrenciler arasında yardımlaşmayı ve dayanışmayı teşvik eden bir platform olmaktır. Bu projeyle, öğrencilerin hem maddi hem de manevi kayıplarını en aza indirmeyi ve sürdürülebilir bir tüketim anlayışını desteklemeyi hedefliyoruz.
            </p>
          </section>

          <!-- Misyonumuz Section -->
          <section id="mission" class="scroll-mt-32">
            <div class="flex items-center gap-2 mb-3">
              <span class="text-2xl font-bold text-indigo-600">#</span>
              <h3 class="text-2xl lg:text-3xl font-extrabold text-gray-900">Misyonumuz</h3>
            </div>
            <div class="h-1.5 w-12 bg-indigo-600 rounded mb-6"></div>
            <p class="text-gray-600 leading-relaxed text-base lg:text-lg mb-8">
              Kampüs içerisinde kaybolan eşyaların sahiplerine ulaşmasını sağlayacak kullanıcı dostu bir sistem geliştirmektir. Bunun yanı sıra, öğrencilerin ihtiyaç duymadıkları eşyaları takas etmelerini ve bu sayede maddi olarak kazanç sağlamalarını amaçlıyoruz. Uzun vadede, bu platformu üniversiteler arası bir ağ haline getirerek, daha geniş bir öğrenci kitlesine ulaşmayı hedefliyoruz.
            </p>
            
            <div class="space-y-4">
              <div class="flex items-start gap-4 p-6">
                <CheckBadgeIcon class="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 class="font-bold text-gray-900 text-lg">Kayıp Eşyaların Sahiplerine Ulaşması</h4>
                  <p class="text-gray-600 mt-1.5 text-sm lg:text-base leading-relaxed">Kampüste kaybolan eşyaların sahiplerine hızlıca ulaşmasını sağlayacak bir sistem. Eşyaların bulunmasını kolaylaştırarak mağduriyetlerin önüne geçmeyi hedefler.</p>
                </div>
              </div>

              <div class="flex items-start gap-4 p-6">
                <CheckBadgeIcon class="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 class="font-bold text-gray-900 text-lg">Eşyaların Takas Edilmesi ve Maddi Kazanç</h4>
                  <p class="text-gray-600 mt-1.5 text-sm lg:text-base leading-relaxed">Öğrencilerin ihtiyaç duymadıkları eşyaları takas ederek paylaşım ve dayanışma kültürünü teşvik ettikleri bütçe dostu platform yapısı.</p>
                </div>
              </div>

              <div class="flex items-start gap-4 p-6">
                <CheckBadgeIcon class="w-6 h-6 text-indigo-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 class="font-bold text-gray-900 text-lg">Üniversiteler Arası Dayanışma Ağı</h4>
                  <p class="text-gray-600 mt-1.5 text-sm lg:text-base leading-relaxed">Uzun vadeli vizyonumuzda kampüsler arası genişleyerek tüm üniversite öğrencilerini kapsayan büyük bir yardımlaşma ekosistemi yaratmak.</p>
                </div>
              </div>
            </div>
          </section>

          <!-- Nasıl Kullanılır Section -->
          <section id="howtouse" class="scroll-mt-32">
            <div class="flex items-center gap-2 mb-3">
              <span class="text-2xl font-bold text-indigo-600">#</span>
              <h3 class="text-2xl lg:text-3xl font-extrabold text-gray-900">Eşyan Kampüste Nasıl Kullanılır?</h3>
            </div>
            <div class="h-1.5 w-12 bg-indigo-600 rounded mb-6"></div>
            
            <div class="relative pl-6 border-l border-indigo-100 space-y-8">
              <div class="relative">
                <span class="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white ring-4 ring-indigo-50"></span>
                <h4 class="font-bold text-gray-900 text-lg">İlan Oluşturun</h4>
                <p class="text-gray-600 text-sm lg:text-base mt-1.5 leading-relaxed">Uygulamaya giriş yaparak takas etmek istediğiniz veya kampüste bulup/kaybettiğiniz eşyalar için hızlıca ilanınızı açın.</p>
              </div>

              <div class="relative">
                <span class="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white ring-4 ring-indigo-50"></span>
                <h4 class="font-bold text-gray-900 text-lg">Güvenli İletişim Kurun</h4>
                <p class="text-gray-600 text-sm lg:text-base mt-1.5 leading-relaxed">İlanlarınızla ilgilenen diğer öğrencilerle başvuru formları üzerinden tamamen şeffaf ve güvenli bir şekilde iletişime geçin.</p>
              </div>

              <div class="relative">
                <span class="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white ring-4 ring-indigo-50"></span>
                <h4 class="font-bold text-gray-900 text-lg">Takası Gerçekleştirin</h4>
                <p class="text-gray-600 text-sm lg:text-base mt-1.5 leading-relaxed">Kampüs sınırları içerisinde yüz yüze buluşarak güvenli teslimat sürecini kolayca tamamlayın.</p>
              </div>
            </div>
          </section>

          <p class="text-gray-500 italic text-sm mt-8 border-t pt-6">
            Tüm süreç, kullanıcıların güvenle ve rahatça işlem yapabileceği şekilde, şeffaf ve anlaşılır olarak tasarlanmıştır.
          </p>

        </div>

        <!-- 3. Right Sticky Illustration Image (6 cols) -->
        <div class="hidden lg:block lg:col-span-6 sticky bottom-8 self-end">
          <div class="flex items-center justify-center">
            <img class="w-full h-auto object-contain select-none" src="../assets/Saly-10.png" alt="Illustration" />
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
html {
  scroll-behavior: smooth;
}
</style>
