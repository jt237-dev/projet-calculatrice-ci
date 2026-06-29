pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "jtdev237/calculatrice-ci"
        DOCKER_TAG = "v${BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                echo '=== Clonage du code depuis GitHub ==='
                git branch: 'master',
                    credentialsId: 'github-credentials',
                    url: 'https://github.com/jt237-dev/projet-calculatrice-ci.git'
            }
        }

        stage('Install') {
            steps {
                echo '=== Installation des dépendances ==='
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                echo '=== Lancement des tests Jest ==='
                sh 'npm test'
            }
        }

        stage('Build Image Docker') {
            steps {
                echo "=== Construction de l'image Docker ==="
                sh "docker build -t ${DOCKER_IMAGE}:${DOCKER_TAG} ."
                sh "docker tag ${DOCKER_IMAGE}:${DOCKER_TAG} ${DOCKER_IMAGE}:latest"
            }
        }

        stage('Push Docker Hub') {
            steps {
                echo '=== Publication sur Docker Hub ==='
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-credentials',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh 'echo $DOCKER_PASS | docker login -u $DOCKER_USER --password-stdin'
                    sh "docker push ${DOCKER_IMAGE}:${DOCKER_TAG}"
                    sh "docker push ${DOCKER_IMAGE}:latest"
                }
            }
        }
    }

    post {
        success {
            echo "✅ Pipeline terminé ! Image disponible sur Docker Hub : ${DOCKER_IMAGE}:${DOCKER_TAG}"
        }
        failure {
            echo '❌ Pipeline échoué — vérifier les logs.'
        }
        always {
            sh 'docker logout'
        }
    }
}               
