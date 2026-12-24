from selenium import webdriver
from selenium.webdriver.common.by import By
import time

driver = webdriver.Chrome()

driver.get("http://localhost:5173/")

time.sleep(3)

print("TEST CASE: Product Display")

products = driver.find_elements(By.TAG_NAME, "img")

print("Total images found:", len(products))

if len(products) > 0:
    print("PASS: Product images are displayed")
else:
    print("FAIL: Product images not found")

driver.quit()