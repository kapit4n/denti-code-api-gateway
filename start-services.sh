#!/bin/bash

# Script to start the related services: broker, auth, patient, provider, appointments, and the api-gateway
# Run this from the denti-code-api-gateway directory

echo "Starting broker service..."
cd ../denti-code-broker-srv && python run.py &

# Wait a moment for broker to start
sleep 5

echo "Starting auth service..."
cd ../denti-code-auth-srv && npm run start:dev &

echo "Starting patient service..."
cd ../denti-code-patients-api && npm run dev &

echo "Starting provider service..."
cd ../denti-code-clinic-provider-api && npm run start:dev &

echo "Starting appointments service..."
cd ../denti-code-appointments && npm run dev &

echo "Starting api-gateway..."
cd ../denti-code-api-gateway && npm run dev &

echo "All services started in the background."