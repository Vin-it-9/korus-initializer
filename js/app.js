class KorusInitializer {
    constructor() {
        this.projectGenerator = new ProjectGenerator();
        this.initializeEventListeners();
        this.updatePackageName();
    }

    initializeEventListeners() {
        const form = document.getElementById('project-form');
        const exploreBtn = document.getElementById('explore-btn');
        document.getElementById('groupId').addEventListener('input', () => this.updatePackageName());
        document.getElementById('artifactId').addEventListener('input', () => this.updatePackageName());
        document.getElementById('artifactId').addEventListener('input', (e) => {
            document.getElementById('name').value = e.target.value;
        });

        exploreBtn.addEventListener('click', () => this.exploreProject());
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.generateProject();
        });
    }

    updatePackageName() {
        const groupId = document.getElementById('groupId').value;
        const artifactId = document.getElementById('artifactId').value;
        const packageName = `${groupId}.${artifactId}`.replace(/[^a-zA-Z0-9.]/g, '');
        document.getElementById('packageName').value = packageName;
    }

    getFormData() {
        const formData = new FormData(document.getElementById('project-form'));
        const config = {};

        for (let [key, value] of formData.entries()) {
            config[key] = value;
        }

        return config;
    }

    exploreProject() {
        const config = this.getFormData();
        const zip = this.projectGenerator.generateProject(config);
        this.showProjectExplorer(zip);
    }

    showProjectExplorer(zip) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50';
        modal.innerHTML = `
            <div class="bg-white rounded-lg w-4/5 max-w-2xl max-h-4/5 overflow-hidden">
                <div class="flex justify-between items-center p-6 border-b">
                    <h3 class="text-xl font-semibold">Project Structure</h3>
                    <button class="modal-close text-2xl font-bold text-gray-500 hover:text-gray-700">&times;</button>
                </div>
                <div class="p-6 overflow-y-auto max-h-96">
                    <div class="file-tree font-mono text-sm" id="file-tree"></div>
                </div>
            </div>
        `;
        const fileTree = modal.querySelector('#file-tree');
        this.buildFileTree(zip, fileTree);
        modal.querySelector('.modal-close').addEventListener('click', () => {
            document.body.removeChild(modal);
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });

        document.body.appendChild(modal);
    }

    buildFileTree(zip, container) {
        const files = [];
        zip.forEach((relativePath, file) => {
            files.push(relativePath);
        });

        files.sort().forEach(path => {
            const div = document.createElement('div');
            div.className = 'py-1';
            const depth = (path.match(/\//g) || []).length;
            const indent = '  '.repeat(depth);
            const name = path.split('/').pop();
            const isFolder = path.endsWith('/');

            div.innerHTML = `${indent}${isFolder ? '📁' : '📄'} <span class="${isFolder ? 'text-blue-600 font-semibold' : 'text-gray-700'}">${name || path}</span>`;
            container.appendChild(div);
        });
    }

    async generateProject() {
        const config = this.getFormData();
        const generateBtn = document.getElementById('generate-btn');
        const originalText = generateBtn.textContent;
        generateBtn.textContent = 'Generating...';
        generateBtn.disabled = true;
        generateBtn.className = generateBtn.className.replace('hover:shadow-lg hover:-translate-y-1', '');

        try {
            await this.projectGenerator.downloadProject(config);
        } finally {
            setTimeout(() => {
                generateBtn.textContent = originalText;
                generateBtn.disabled = false;
                generateBtn.className += ' hover:shadow-lg hover:-translate-y-1';
            }, 1000);
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new KorusInitializer();
});
