import os
import time
import requests
import logging
import random

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

BACKEND_URL = os.getenv("BACKEND_URL", "http://localhost:8080")

# Structured threat intelligence data with relationships
THREAT_CAMPAIGNS = [
    {
        "name": "Campaign Alpha",
        "indicators": [
            {"type": "IP", "value": "185.220.101.34", "source": "AbuseIPDB"},
            {"type": "DOMAIN", "value": "evil-c2-server.com", "source": "AbuseIPDB"},
            {"type": "URL", "value": "http://evil-c2-server.com/beacon.exe", "source": "URLHaus"},
            {"type": "HASH", "value": "e99a18c428cb38d5f260853678922e03", "source": "URLHaus"},
        ],
        "relationships": [
            {"source_idx": 0, "target_idx": 1, "type": "RESOLVES_TO"},
            {"source_idx": 1, "target_idx": 2, "type": "HOSTS"},
            {"source_idx": 2, "target_idx": 3, "type": "DELIVERS"},
        ]
    },
    {
        "name": "Campaign Bravo",
        "indicators": [
            {"type": "IP", "value": "91.215.85.142", "source": "AbuseIPDB"},
            {"type": "DOMAIN", "value": "phishing-login.net", "source": "AbuseIPDB"},
            {"type": "URL", "value": "http://phishing-login.net/office365", "source": "URLHaus"},
            {"type": "IP", "value": "45.33.32.156", "source": "AbuseIPDB"},
        ],
        "relationships": [
            {"source_idx": 0, "target_idx": 1, "type": "RESOLVES_TO"},
            {"source_idx": 1, "target_idx": 2, "type": "HOSTS"},
            {"source_idx": 3, "target_idx": 1, "type": "RESOLVES_TO"},
        ]
    },
    {
        "name": "Campaign Charlie",
        "indicators": [
            {"type": "IP", "value": "192.168.1.100", "source": "AbuseIPDB"},
            {"type": "DOMAIN", "value": "malware-drop.xyz", "source": "AbuseIPDB"},
            {"type": "URL", "value": "http://malware-drop.xyz/payload.exe", "source": "URLHaus"},
            {"type": "HASH", "value": "d41d8cd98f00b204e9800998ecf8427e", "source": "URLHaus"},
            {"type": "IP", "value": "10.0.0.50", "source": "AbuseIPDB"},
        ],
        "relationships": [
            {"source_idx": 0, "target_idx": 1, "type": "RESOLVES_TO"},
            {"source_idx": 1, "target_idx": 2, "type": "HOSTS"},
            {"source_idx": 2, "target_idx": 3, "type": "DELIVERS"},
            {"source_idx": 4, "target_idx": 1, "type": "RESOLVES_TO"},
        ]
    },
]

def get_auth_token():
    try:
        response = requests.post(f"{BACKEND_URL}/api/auth/login", json={"username": "admin", "password": "admin"})
        if response.status_code == 200:
            return response.json().get("token")
        else:
            logging.error(f"Failed to authenticate: {response.text}")
    except Exception as e:
        logging.error(f"Error authenticating: {e}")
    return None

def push_indicator(token, indicator_type, value, source):
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    payload = {
        "type": indicator_type,
        "value": value,
        "source": source
    }
    try:
        response = requests.post(f"{BACKEND_URL}/api/indicators", json=payload, headers=headers)
        if response.status_code == 200:
            indicator_id = response.json().get("id")
            logging.info(f"Pushed {indicator_type} {value} -> ID: {indicator_id}")
            return indicator_id
        else:
            logging.error(f"Failed to push indicator: {response.text}")
    except Exception as e:
        logging.error(f"Error pushing indicator: {e}")
    return None

def push_relationship(token, source_id, target_id, rel_type):
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    payload = {
        "sourceId": source_id,
        "targetId": target_id,
        "type": rel_type
    }
    try:
        response = requests.post(f"{BACKEND_URL}/api/relationships", json=payload, headers=headers)
        if response.status_code == 200:
            logging.info(f"Created relationship: {source_id} --[{rel_type}]--> {target_id}")
        else:
            logging.error(f"Failed to push relationship: {response.text}")
    except Exception as e:
        logging.error(f"Error pushing relationship: {e}")

def ingest_campaign(token, campaign):
    logging.info(f"Ingesting campaign: {campaign['name']}")
    
    # Step 1: Push all indicators and collect their IDs
    indicator_ids = []
    for ind in campaign["indicators"]:
        ind_id = push_indicator(token, ind["type"], ind["value"], ind["source"])
        indicator_ids.append(ind_id)
    
    # Step 2: Push all relationships using the collected IDs
    for rel in campaign["relationships"]:
        source_id = indicator_ids[rel["source_idx"]]
        target_id = indicator_ids[rel["target_idx"]]
        if source_id and target_id:
            push_relationship(token, source_id, target_id, rel["type"])
        else:
            logging.warning(f"Skipping relationship due to missing IDs")

def fetch_data():
    token = get_auth_token()
    if not token:
        logging.warning("No token available. Skipping this cycle.")
        return

    for campaign in THREAT_CAMPAIGNS:
        ingest_campaign(token, campaign)

if __name__ == "__main__":
    logging.info("Starting Threat Intel Worker (Graph-Enabled)...")
    # Wait for backend to be fully up
    time.sleep(15)
    while True:
        fetch_data()
        logging.info("Sleeping for 5 minutes...")
        time.sleep(300)
