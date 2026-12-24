from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()

driver.get("http://localhost:5173/")

try:
    body = driver.find_element(By.TAG_NAME, "body")

    if body.is_displayed():
        print("PASS: Website loaded successfully")
    else:
        print("FAIL: Website is not displayed")

except:
    print("FAIL: Website loading error")

driver.quit()