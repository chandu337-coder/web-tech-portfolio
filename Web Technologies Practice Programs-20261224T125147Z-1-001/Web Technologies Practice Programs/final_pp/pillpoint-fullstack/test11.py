from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()

driver.get("http://localhost:5173/")

products = driver.find_elements(By.CSS_SELECTOR, ".product-card")

if len(products) > 0:
    print("PASS: Products are displayed")
else:
    print("FAIL: Products not found")

driver.quit()