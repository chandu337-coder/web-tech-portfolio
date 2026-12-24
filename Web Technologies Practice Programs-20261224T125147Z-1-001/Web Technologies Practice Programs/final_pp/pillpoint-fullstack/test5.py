from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()

driver.get("http://localhost:5173/")

try:
    heading = driver.find_element(By.TAG_NAME, "h1")

    if heading.is_displayed():
        print("PASS: Page heading is displayed")
    else:
        print("FAIL: Page heading is not displayed")

except:
    print("FAIL: Heading not found")

driver.quit()