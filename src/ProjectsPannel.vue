<template>
    <Panel v-model="isOpen">
        <div class="content">
            <h2>Projects</h2>


            <div class="projects-list">
                <ProjectCard
                    v-for="project in projects"
                    :key="project.id"
                    :project="project"
                    :hidden="activeProject?.id === project.id"
                    @select="openProject"
                />
            </div>

            <ProjectModal
                v-if="activeProject"
                :project="activeProject"
                :origin-el="activeCardEl"
                @close="closeProject"
            />
        </div>
    </Panel>
</template>

<script setup>
    import Panel from './pannel.vue'
    import { ref, nextTick } from 'vue'
    import ProjectCard from './ProjectCard.vue'
    import ProjectModal from './ProjectModal.vue'

    const  isOpen = ref(false);

    defineExpose({ open: () => isOpen.value = true })

    const activeProject = ref(null)
    const activeCardEl = ref(null)

    function openProject(project, cardEl) {
        activeCardEl.value = cardEl
        activeProject.value = project
    }

    function closeProject() {
        const cardEl = activeCardEl.value
        activeProject.value = null
        activeCardEl.value = null
        // the card is visible again after this tick, so it can take focus back
        nextTick(() => cardEl?.focus({ preventScroll: true }))
    }


const projects = [
  {
    id: 8,
    name: 'Monnig Meteorite Gallery App',
    tags: ['Flutter', 'Dart', 'Android', 'iOS', 'Text-to-Speech', 'Accessibility'],
    description: 'A Flutter app for Android and iOS, built as a team course project, that guides visitors through TCU\'s Monnig Meteorite Gallery. I was the team lead and lead architect. The app has a map of the gallery\'s rooms and sections, a self-guided tour that walks through the sections in order, and a searchable collection of 3,000+ meteorites. You can filter by year of find, show only what is on display, view photos, and save favorites. Content can be read aloud in English or Spanish, with play, pause, adjustable speed, and handling for interruptions such as phone calls. A first-launch survey sets language and visual preferences. All content is bundled with the app, so it works fully offline and nothing leaves the device.',
    github: 'https://github.com/PathNotFound404/cosc-40943-team-06-Monnig-Gallery',
    preferredLink: 'github',
    download: { url: 'https://github.com/PathNotFound404/cosc-40943-team-06-Monnig-Gallery/releases/latest' }
  },
  {
    id: 1,
    name: 'CUDA Image Processor',
    tags: ['Cuda', 'C', `Parallel Programming`, 'Image Processing'],
    description: 'CUDA-Accelerated Image Processing is a high-performance C++/CUDA project that applies common image filters to P6 PPM images using GPU parallelism. It includes effects like channel dropping, blur, sharpen, and Sobel edge detection, and is designed to compare GPU processing against CPU results for both correctness and performance. The tool reports timing for host-to-device transfer, kernel execution, and device-to-host transfer, making it useful for understanding CUDA workflow efficiency in real image-processing tasks. Overall, this project demonstrates practical GPU acceleration, memory management, and filter implementation in a clean command-line workflow. To Learn more about the project, check out the GitHub repository.',
    github: 'https://github.com/PathNotFound404/CUDA-Accelerated-Image-Processing',
    preferredLink: 'github',
    media: [
        { type: 'image', src: '/projects/cuda/Default.jpg', alt: 'Default' },
        { type: 'image', src: '/projects/cuda/Blur.jpg', alt: 'Blur' },
        { type: 'image', src: '/projects/cuda/DropBlue.jpg', alt: 'Drop Bue' },
        { type: 'image', src: '/projects/cuda/DropRed.jpg', alt: 'Drop Red' },
        { type: 'image', src: '/projects/cuda/DropGreen.jpg', alt: 'Drop Green' },
        { type: 'image', src: '/projects/cuda/Sharpen.jpg', alt: 'Sharpen' },
        { type: 'image', src: '/projects/cuda/SobelX.jpg', alt: 'Sobel X' },
        { type: 'image', src: '/projects/cuda/SobelY.jpg', alt: 'Sobel Y' },
    ]
  },
  {
    id: 7,
    name: 'USPTO Patent Intelligence',
    tags: ['Python', 'DuckDB', 'PySide6', 'Matplotlib', 'macOS', 'Windows'],
    description: 'A desktop app for macOS and Windows built as a team course project that turns the USPTO\'s weekly office action bulk data into charts of patent examination activity. It imports and validates the raw files, builds a staged DuckDB dataset, creates visualizations by document code, technology center, art unit, and rejection type, lets you trace any chart or bar back to its source office action records, and exports labeled PNGs. Everything runs locally with no network connection.',
    github: 'https://github.com/PathNotFound404/cosc-40943-team-06-USPTO',
    preferredLink: 'github',
    download: { url: 'https://github.com/PathNotFound404/cosc-40943-team-06-USPTO/releases/latest' },
    media: [
        { type: 'image', src: '/projects/USPTO/Visulization Screen.png', alt: 'Visualization Screen' },
        { type: 'image', src: '/projects/USPTO/Detail Screen.png', alt: 'Detail Screen' },
        { type: 'image', src: '/projects/USPTO/Office actions by Document Code.png', alt: 'Office actions by Document Code' },
        { type: 'image', src: '/projects/USPTO/Office actions by Technology Center.png', alt: 'Office actions by Technology Center' },
        { type: 'image', src: '/projects/USPTO/Office actions by Art Unit, Technology Center 1600.png', alt: 'Office actions by Art Unit, Technology Center 1600' },
        { type: 'image', src: '/projects/USPTO/Rejections by type.png', alt: 'Rejections by type' },
        { type: 'image', src: '/projects/USPTO/Rejection types by Technology Center.png', alt: 'Rejection types by Technology Center' },
        { type: 'image', src: '/projects/USPTO/Document Codes by Technology Center.png', alt: 'Document Codes by Technology Center' },
    ]
  },
  {
    id: 2,
    name: 'Letterboxd Movie Recommendations',
    tags: ['Java', 'Maven', 'Swing', 'Web Scraping'],
    description: 'Desktop application that gets user data from Letterboxd and uses it to generate movie recommendations based on their watch history and ratings.',
    github: 'https://github.com/PathNotFound404/Movie-Picker',
    preferredLink: 'github',
    media : [
        { type: 'video', provider: 'youtube', id: '3zIoOIVOK14', title: 'Demo' },
    ]
  },
  {
    id: 3,
    name: 'C++ Shell',
    tags: ['C++'],
    description: 'A simple shell implementation in C++ with basic command execution and pipeline support.',
    github: 'https://github.com/PathNotFound404/C_Shell',
    preferredLink: 'github'
  },
  {
    id: 4,
    name: 'TV Database',
    tags: ['Python', 'MySQL'],
    description: 'Designed a relational database in MySQL that store 10,000+ TV shows, and a python GUI to manage and view the data.',
    github: 'https://github.com/PathNotFound404/TV-Database',
    preferredLink: 'github'
  },
  {
    id: 5,
    name: 'Portfolio Site',
    tags: ['Vue', 'JavaScript', 'HTML', 'CSS'],
    description: 'Yes I even built this site and you can view the code on GitHub.',
    github: 'https://github.com/PathNotFound404/Portfolio-Site',
    preferredLink: 'github'
  },
  {
    id: 6,
    name: 'Project Pulse',
    tags: ['Vue', "Springboot", 'Azure', "Docker", "CI/CD"],
    description: 'A full-stack peer evaluation platform built for TCU\'s CS senior design program, replacing manual form workflows with automated score aggregation, real-time feedback, and role-based dashboards.',
    github: 'https://github.com/PathNotFound404/Project-Pulse-Web-Tech-Final-Project',
    preferredLink: 'github'
  }
]

</script>

<style scoped>

h2 {
    color: #fff;
}

.content {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 100%;
    max-width: 1200px;
}

.projects-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 18px;
    margin-top: 18px;
    width: 100%;
}


</style>