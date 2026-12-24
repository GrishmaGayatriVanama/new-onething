
pipeline {
    agent any

    stages {
        stage('Hello') {
            steps {
                echo 'Hello from Jenkins Pipeline!'
            }
        }

        stage('Build') {
            steps {
                bat '''
                    echo Checking Node.js version
                    node --version

                    echo Checking npm version
                    npm --version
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
