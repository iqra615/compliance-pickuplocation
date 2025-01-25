pipeline {
    agent any

    environment {
        APP_IMAGE_NAME = 'compliance-ui'
    }

    stages {
        stage('Branck checking') {
            steps {
                script {
                    if (env.BRANCH_NAME != 'dev' && env.BRANCH_NAME != 'prod') {
                        currentBuild.result = 'ABORTED'
                        echo "Pipeline aborted because this is not a 'dev' or 'prod' branch."
                    }
                }
            }
        }

        stage('Set Environment Variables') {
            steps {
                script {
                    if (env.BRANCH_NAME == 'dev') {
                        echo "Running for dev environment"
                        env.APP_IMAGE_VERSION = '0.0.2-dev'
                        env.DOCKER_REPO = 'orbitmoney/compliance-ui'
                        env.DOCKER_REGISTRY = 'registry.orbitmoney.com'
                        env.DOCKER_TAG = "${env.DOCKER_REGISTRY}/${env.DOCKER_REPO}:${env.APP_IMAGE_VERSION}"
                        env.REMOTE_SERVER_IP = 'dev04.orbitmoney.com'
                        env.SSH_CREDENTIALS = 'dev04All' // Replace with Jenkins SSH credentials
                        env.COMPOSE_FILE_PATH = '/home/ec2-user/stack/frontend/docker-compose.yml'
                    }
                    
                    else if (env.BRANCH_NAME == 'prod') {
                        echo "Running for prod environment"
                        env.APP_IMAGE_VERSION = '0.0.2-app'
                        env.DOCKER_REPO = 'orbitmoney/compliance-ui'
                        env.DOCKER_REGISTRY = 'registry.orbitmoney.com'
                        env.DOCKER_TAG = "${env.DOCKER_REGISTRY}/${env.DOCKER_REPO}:${env.APP_IMAGE_VERSION}"
                        env.REMOTE_SERVER_IP = 'compliance.orbitmoney.com'
                        env.SSH_CREDENTIALS = 'prod06web' // Replace with Jenkins SSH credentials
                        env.COMPOSE_FILE_PATH = '/home/ec2-user/stack/frontend/docker-compose.yml'
                        
                    }
                     else {
                        error "Unknown branch: ${env.BRANCH_NAME}. Only dev, demo, and prod are supported!"
                    }
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    echo 'Building Docker Image...'
                    sh "docker build -t ${env.DOCKER_TAG} ."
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
                        docker login ${env.DOCKER_REGISTRY} --username $DOCKER_USERNAME --password $DOCKER_PASSWORD
                        
                        echo "Pushing image ${env.DOCKER_TAG}..."
                        docker push ${env.DOCKER_TAG}
                        """
                    }
                }
            }
        }

        stage('Deploy to EC2') {
            steps {
                script {
                    echo 'Deploying Docker Compose to EC2...'
                    echo 'Deploying Docker Compose to EC2...'
                    echo "Remote Server IP: ${env.REMOTE_SERVER_IP}"
                    echo "Docker Compose File Path: ${env.COMPOSE_FILE_PATH}"
                    echo "SSH Credentials: ${env.SSH_CREDENTIALS}"

                    sshagent([env.SSH_CREDENTIALS]) {
                        sh """
                        ssh -o StrictHostKeyChecking=no ec2-user@${env.REMOTE_SERVER_IP} "
                        echo 'Pulling latest Docker image...';
                        docker pull ${env.DOCKER_TAG};
                        docker stop ${env.APP_IMAGE_NAME} || true;
                        docker rm -f ${env.APP_IMAGE_NAME} || true;
                        docker rmi -f ${env.DOCKER_REGISTRY}/${env.DOCKER_REPO}:${env.APP_IMAGE_VERSION} || true;
                        echo 'Restarting services with Docker Compose...';
                        docker-compose -f ${env.COMPOSE_FILE_PATH} up -d ${env.APP_IMAGE_NAME};"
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
