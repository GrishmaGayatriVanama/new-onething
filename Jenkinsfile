
pipeline {
    agent any

    stages {
        stage('Hello') {
            steps {
                echo 'Hello from Jenkins Pipeline!'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat '''
                    echo Installing Node.js dependencies
                    npm install
                '''
            }
        }

        stage('Test') {
            steps {
                echo 'Testing my Node.js application'
            }
        }
    }
}
