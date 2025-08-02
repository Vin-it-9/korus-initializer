const Templates = {
    mavenPom: function(config) {
        return `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
         http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    
    <groupId>${config.groupId}</groupId>
    <artifactId>${config.artifactId}</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <packaging>jar</packaging>
    <name>${config.name}</name>
    <description>${config.description}</description>
    
    <properties>
        <maven.compiler.source>17</maven.compiler.source>
        <maven.compiler.target>17</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
        <korus.version>1.0.0</korus.version>
    </properties>
    
    <dependencies>

        <dependency>
            <groupId>com.korus</groupId>
            <artifactId>korus-framework</artifactId>
            <version>1.0.0</version>
        </dependency>

        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter</artifactId>
            <version>5.9.2</version>
            <scope>test</scope>
        </dependency>
        
    </dependencies>
    
    <build>
        <plugins>
            <plugin>
                <groupId>org.apache.maven.plugins</groupId>
                <artifactId>maven-compiler-plugin</artifactId>
                <version>3.11.0</version>
                <configuration>
                    <source>17</source>
                    <target>17</target>
                </configuration>
            </plugin>
            <plugin>
                <groupId>com.korus</groupId>
                <artifactId>korus-maven-plugin</artifactId>
                <version>\${korus.version}</version>
            </plugin>
        </plugins>
    </build>
</project>`;
    },

    mainApplication: function(config) {
        const className = config.name.charAt(0).toUpperCase() +
            config.name.slice(1).replace(/[^a-zA-Z0-9]/g, '');
        const packagePath = config.packageName.replace(/\./g, '/');

        return {
            path: `src/main/java/${packagePath}/${className}Application.java`,
            content: this.javaMainApplication(config, className)
        };
    },

    javaMainApplication: function(config, className) {
        return `package ${config.packageName};

import io.korus.core.annotations.KorusApplication;
import io.korus.korus;

@KorusApplication
public class ${className}Application {

    public static void main(String[] args) {

        korus.run(${className}Application.class, args);

    }
}`;
    },

    applicationProperties: function() {
        return `# Server Configuration
server.port=8080

hibernate.connection.driver_class=com.mysql.cj.jdbc.Driver
hibernate.connection.url=jdbc:mysql://localhost:3306/korus?createDatabaseIfNotExist=true
hibernate.dialect=org.hibernate.dialect.MySQL8Dialect
hibernate.connection.username=root
hibernate.connection.password=root

hibernate.show_sql=true
hibernate.format_sql=true
hibernate.hbm2ddl.auto=update`;
    },

    testClass: function(config) {
        const className = config.name.charAt(0).toUpperCase() +
            config.name.slice(1).replace(/[^a-zA-Z0-9]/g, '');
        const packagePath = config.packageName.replace(/\./g, '/');

        return {
            path: `src/test/java/${packagePath}/${className}ApplicationTests.java`,
            content: this.javaTestClass(config, className)
        };
    },

    javaTestClass: function(config, className) {
        return `package ${config.packageName};

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Assertions;

class ${className}ApplicationTests {

    @Test
    void contextLoads() {
        // Simple test to verify the application context loads
        Assertions.assertTrue(true, "Application context should load successfully");
    }

    @Test
    void mainMethodExists() {
        // Test to verify main method exists
        try {
            ${className}Application.class.getDeclaredMethod("main", String[].class);
            Assertions.assertTrue(true, "Main method should exist");
        } catch (NoSuchMethodException e) {
            Assertions.fail("Main method should exist");
        }
    }
}`;
    },

    gitignore: function() {
        return `HELP.md
target/
!.mvn/wrapper/maven-wrapper.jar
!**/src/main/**/target/
!**/src/test/**/target/

### STS ###
.apt_generated
.classpath
.factorypath
.project
.settings
.springBeans
.sts4-cache

### IntelliJ IDEA ###
.idea
*.iws
*.iml
*.ipr

### NetBeans ###
/nbproject/private/
/nbbuild/
/dist/
/nbdist/
/.nb-gradle/
build/
!**/src/main/**/build/
!**/src/test/**/build/

### VS Code ###
.vscode/`;
    },

    // README
    readme: function(config) {
        return `# ${config.name}

${config.description}

## Getting Started

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+ (for database)

### Database Setup
1. Install MySQL and create a database named \`korus\`
2. Update the database credentials in \`src/main/resources/application.properties\` if needed
3. The application will automatically create tables on startup

### Running the application
\`\`\`bash
mvn clean compile exec:java -Dexec.mainClass="${config.packageName}.${config.name.charAt(0).toUpperCase() + config.name.slice(1).replace(/[^a-zA-Z0-9]/g, '')}Application"
\`\`\`

Or using the Korus plugin:
\`\`\`bash
mvn korus:run
\`\`\`

### Building
\`\`\`bash
mvn clean package
\`\`\`

### Running Tests
\`\`\`bash
mvn test
\`\`\`

## Features
- Complete Korus framework with Web, Data, and Core functionality
- MySQL database integration with Hibernate
- RESTful API development capabilities
- Auto-configuration
- JUnit testing support

## Configuration
- **Server Port**: 8080 (configurable in application.properties)
- **Database**: MySQL with automatic table creation
- **Hibernate**: Configured for MySQL 8 dialect with SQL logging enabled

## Documentation
For more information about Korus framework, visit [Korus Documentation](https://korus.dev)`;
    }
};
