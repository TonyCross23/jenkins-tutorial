pipeline {
    agent any

    tools {
        nodejs 'Node 24'
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Save build output') {
            steps {
                archiveArtifacts artifacts: 'dist/add.js'
            }
        }
    }
}