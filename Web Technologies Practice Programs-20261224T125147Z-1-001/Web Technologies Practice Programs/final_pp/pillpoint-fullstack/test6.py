from selenium import webdriver
from selenium.webdriver.common.by import By
import time

driver = webdriver.Chrome()

driver.maximize_window()

driver.get("http://localhost:5173/")

time.sleep(3)

print("TEST CASE 6: Navigation Links")

links = driver.find_elements(By.TAG_NAME, "a")

print("Total links found:", len(links))

if len(links) > 0:
    print("PASS: Navigation links are available")

    for link in links:
        print(link.text)

else:
    print("FAIL: No links found")

time.sleep(3)

driver.quit()