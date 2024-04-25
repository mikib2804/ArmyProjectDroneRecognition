import io
import numpy as np
import pandas as pd
from matplotlib import pyplot as plt
import seaborn as sns

from mongoUpdate import MongoUpdateFile


class StatisticDataSchema:
    def __init__(self):
        self.objectDetection = []
        self.names = []

    def process_data(self):
        obj = MongoUpdateFile(None, None, None, None, None, None)
        camList = obj.get_all_Camfiles()

        for item in camList:
            self.objectDetection.append(
                {"amount": item["numOfDetection"], "baseName": item["baseName"]}
            )
        print(self.objectDetection)

    def plot_data(self):
        self.process_data()
        self.objectDetection = sorted(
            self.objectDetection, key=lambda x: x["amount"], reverse=True
        )
        maxBase = self.objectDetection[0]["baseName"]
        print(maxBase)
        sns.set(font_scale=0.8)  # set font size of letters
        plt.figure(figsize=(10, 6))  # Set the figure size
        ax = sns.barplot(
            x=[
                item["baseName"] for item in self.objectDetection
            ],  # List comprehension to extract baseName
            y=[
                item["amount"] for item in self.objectDetection
            ],  # List comprehension to extract amount
            # palette="gist_heat",
            palette="Blues",  # Use 'Blues' colorma
            orient="v",
            linewidth=0.5,  # Adjust the width of the lines
            # color="blue",  # Set color to blue
        )

        plt.ylabel("Amount detected Drones", fontsize=11)
        plt.xlabel("Camera", fontsize=11)
        plt.title("Total Count by Camera", loc="Center", fontsize=14)
        plt.xticks(rotation=45)  # Rotate x labels for better visibility
        plt.tight_layout()  # Adjust layout to prevent clipping of labels
        for p in ax.patches:
            ax.annotate(
                format(int(p.get_height())),
                (p.get_x() + p.get_width() / 2.0, p.get_height()),
                ha="center",
                va="center",
                xytext=(0, 9),
                textcoords="offset points",
            )
        buffer = io.BytesIO()
        plt.savefig(buffer, format="jpeg")
        buffer.seek(0)
        # Clear the plot
        plt.clf()
        plt.close()
        # print(buffer.getvalue())
        return buffer.getvalue(), maxBase


# Example usage:
plotter = StatisticDataSchema()
bufferData = plotter.plot_data()
