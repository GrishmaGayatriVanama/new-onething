pipeline {
    agent any

    environment {
        APP_NAME = 'my-node-app'
        APP_PORT = '3000'
    }

    stages {
        stage('Check Environment') {
            steps {
                bat '''
                    echo Application Name: %APP_NAME%
                    echo Application Port: %APP_PORT%
                    echo Checking Node.js
                    node --version
                '''
            }
        }
    }
}