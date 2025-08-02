class ProjectGenerator {
    constructor() {
        this.zip = new JSZip();
    }

    generateProject(config) {
        this.zip = new JSZip();
        this.createProjectStructure(config);
        this.generateBuildFile(config);
        this.generateMainApplication(config);
        this.generateTestClass(config);
        this.generateConfigFiles(config);
        this.generateDocumentation(config);

        return this.zip;
    }

    createProjectStructure(config) {
        const packagePath = config.packageName.replace(/\./g, '/');
        this.zip.folder(`src/main/java/${packagePath}`);
        this.zip.folder(`src/test/java/${packagePath}`);
        this.zip.folder('src/main/resources');
        this.zip.folder('src/main/resources/static');
        this.zip.folder('src/main/resources/templates');
        this.zip.folder('.mvn/wrapper');
    }

    generateBuildFile(config) {
        this.zip.file('pom.xml', Templates.mavenPom(config));
    }

    generateMainApplication(config) {
        const mainApp = Templates.mainApplication(config);
        this.zip.file(mainApp.path, mainApp.content);
    }

    generateTestClass(config) {
        const testClass = Templates.testClass(config);
        this.zip.file(testClass.path, testClass.content);
    }

    generateConfigFiles(config) {
        this.zip.file('src/main/resources/application.properties',
            Templates.applicationProperties());
        this.zip.file('.gitignore', Templates.gitignore());
    }

    generateDocumentation(config) {
        this.zip.file('README.md', Templates.readme(config));
    }

    async downloadProject(config) {
        const zip = this.generateProject(config);
        const content = await zip.generateAsync({ type: 'blob' });

        const link = document.createElement('a');
        link.href = URL.createObjectURL(content);
        link.download = `${config.artifactId}.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    }
}
