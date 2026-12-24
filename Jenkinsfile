pipeline {
    agent any

    stages {
        stage('Use Jenkins Credential') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'db-password',
                        variable: 'DB_PASSWORD'
                    )
                ]) {
                    bat '''
                        if defined DB_PASSWORD (
                            echo Database credential is available
                        ) else (
                            echo Credential is missing
                            exit /b 1
                        )
                    '''
                }
            }
        }
    }
}