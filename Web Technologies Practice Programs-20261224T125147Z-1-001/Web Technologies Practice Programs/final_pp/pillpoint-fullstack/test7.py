from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()

driver.get("http://localhost:5173/")

images = driver.find_elements(By.TAG_NAME, "img")

if len(images) > 0:
    print("PASS: Images are available")
else:
    print("FAIL: No images found")

driver.quit()