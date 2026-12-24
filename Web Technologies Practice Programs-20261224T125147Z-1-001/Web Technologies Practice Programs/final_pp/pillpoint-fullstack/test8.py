from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()

driver.get("http://localhost:5173/")

buttons = driver.find_elements(By.TAG_NAME, "button")

if len(buttons) > 0:
    print("PASS: Buttons are available")
else:
    print("FAIL: No buttons found")

driver.quit()