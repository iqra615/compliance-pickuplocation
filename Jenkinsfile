pipeline {
    agent any

    environment {
        APP_IMAGE_NAME = 'compliance-ui'
        APP_IMAGE_VERSION = '0.0.2-dev'
        DOCKER_REPO = 'orbitmoney/compliance-ui'
        DOCKER_REGISTRY = 'registry.orbitmoney.com'
        DOCKER_TAG = "${DOCKER_REGISTRY}/${DOCKER_REPO}:${APP_IMAGE_VERSION}"
        REMOTE_SERVER_IP = 'dev04.orbitmoney.com'
        SSH_CREDENTIALS = 'dev04All' // Replace with Jenkins SSH credentials ID
        COMPOSE_FILE_PATH = '/home/ec2-user/stack/frontend/docker-compose.yml'
    }

    stages {
        stage('Build Docker Image') {
            steps {
                script {
                    echo 'Building Docker Image...'
                    sh "docker build -t ${DOCKER_TAG} ."
                }
            }
        }

        stage('Push to Docker Registry') {
            steps {
                script {
                    echo 'Pushing Docker Image to Registry...'
                    withCredentials([usernamePassword(credentialsId: 'prod02',
                    usernameVariable: 'DOCKER_USERNAME', passwordVariable: 'DOCKER_PASSWORD')]) {
                        sh """
                        echo "Logging in to Docker registry..."
                        docker login ${DOCKER_REGISTRY} --username $DOCKER_USERNAME --password $DOCKER_PASSWORD
                        
                        echo "Pushing image ${DOCKER_TAG}..."
                        docker push ${DOCKER_TAG}
                        """
                    }
                }
            }
        }

       stage('Deploy to EC2') {
            steps {
                script {
                    echo 'Deploying Docker Compose to EC2...'
                    sshagent([SSH_CREDENTIALS]) {
                        sh """
                        ssh -o StrictHostKeyChecking=no ec2-user@${REMOTE_SERVER_IP} "
                        echo 'Pulling latest Docker image...';
                        docker pull ${DOCKER_TAG};
                        docker stop ${APP_IMAGE_NAME} || true;
                        docker rm -f ${APP_IMAGE_NAME} || true;
                        docker rmi -f ${DOCKER_REGISTRY}/${DOCKER_REPO}:${APP_IMAGE_VERSION} || true;
                        echo 'Restarting services with Docker Compose...';
                        docker-compose -f ${COMPOSE_FILE_PATH} up -d ${APP_IMAGE_NAME};"
                        """
                    }
                }
            }
        }
    }

    post {
        always {
            echo 'Pipeline execution completed.'
        }
        failure {
            echo 'Pipeline failed. Check the logs for details.'
        }
    }
}
