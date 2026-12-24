from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()

driver.get("http://localhost:5173/login")

try:
    inputs = driver.find_elements(By.TAG_NAME, "input")

    if len(inputs) > 0:
        print("PASS: Login form is available")
    else:
        print("FAIL: Login form not found")

except:
    print("FAIL: Login page not available")

driver.quit()